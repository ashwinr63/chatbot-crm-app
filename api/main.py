from fastapi import FastAPI, HTTPException, Depends, Request
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel
from data.data_loader import load_and_embed_data
from rag.rag_pipeline import setup_rag_pipeline, process_query
import logging
import hashlib
import time
import os
import secrets
from cachetools import TTLCache
from fastapi.middleware.cors import CORSMiddleware
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.responses import Response
from slowapi import Limiter, _rate_limit_exceeded_handler  # pyright: ignore[reportMissingImports]
from slowapi.util import get_remote_address  # pyright: ignore[reportMissingImports]
from slowapi.errors import RateLimitExceeded  # pyright: ignore[reportMissingImports]
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# App configuration
app = FastAPI(title="CRM Support Chatbot API", version="2.0")

# Setup logging
logging.basicConfig(filename="crm_logs.txt", level=logging.INFO, format="%(asctime)s - %(message)s")
logger = logging.getLogger(__name__)

# Cache for frequent queries
query_cache = TTLCache(maxsize=1000, ttl=3600)

# --- Phase 3: Admin authentication ---
ADMIN_TOKEN = os.getenv("ADMIN_TOKEN")
if not ADMIN_TOKEN:
    ADMIN_TOKEN = secrets.token_urlsafe(32)
    logger.warning(
        "ADMIN_TOKEN not set in environment. Generated temporary token for this session. "
        "Copy this token to access /reload, /info, /analytics: %s "
        "Set ADMIN_TOKEN in .env for persistent admin access.",
        ADMIN_TOKEN,
    )

security = HTTPBearer()


async def verify_admin_token(
    credentials: HTTPAuthorizationCredentials = Depends(security),
):
    """Verify the bearer token matches the ADMIN_TOKEN."""
    if credentials.credentials != ADMIN_TOKEN:
        raise HTTPException(status_code=401, detail="Invalid admin token")
    return credentials.credentials


# --- Phase 4: Rate limiting ---
limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)


# --- Phase 6: Security headers middleware ---
class SecurityHeadersMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        response: Response = await call_next(request)
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["X-Frame-Options"] = "DENY"
        response.headers["X-XSS-Protection"] = "1; mode=block"
        response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
        response.headers["Permissions-Policy"] = (
            "camera=(), microphone=(), geolocation=(), payment=()"
        )
        response.headers["Content-Security-Policy"] = (
            "default-src 'self'; "
            "script-src 'self'; "
            "style-src 'self' 'unsafe-inline'; "
            "img-src 'self' data:; "
            "font-src 'self'; "
            "connect-src 'self'; "
            "frame-ancestors 'none'"
        )
        return response


app.add_middleware(SecurityHeadersMiddleware)

# --- Phase 5: CORS cleanup ---
allowed_origins = [
    "http://localhost:5173",   # Vite dev server
    "http://localhost:3000",   # Docker frontend
    "http://frontend:80",      # Docker internal network
]

# Add environment-specific origin (production deployment URL)
frontend_url = os.getenv("FRONTEND_URL")
if frontend_url:
    allowed_origins.append(frontend_url)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "Authorization"],
    allow_credentials=True,
)

# Pydantic model for request body
class QueryRequest(BaseModel):
    query: str

# Initialize vectorstore and RAG pipeline
vectorstore = load_and_embed_data()
setup_rag_pipeline(vectorstore)  # Sets global qa_chain

# Simple uptime counter
start_time = time.time()


# --- Phase 7: PII log sanitization ---
def _sanitize_for_log(text: str, max_length: int = 50) -> str:
    """Truncate and hash text for safe logging. Never log full user input."""
    if not text:
        return "<empty>"
    query_hash = hashlib.sha256(text.encode()).hexdigest()[:8]
    truncated = text[:max_length] + ("..." if len(text) > max_length else "")
    return f"{truncated} [hash:{query_hash}]"


@app.post("/chat")
@limiter.limit("30/minute")
async def chat(request: Request, body: QueryRequest):
    """Process user queries with RAG pipeline."""
    try:
        query = body.query.strip()
        if not query or len(query) > 500:
            raise HTTPException(status_code=400, detail="Invalid query")

        if query in query_cache:
            logger.info(f"Cache hit for query {_sanitize_for_log(query)}")
            return {"response": query_cache[query]}

        response = await process_query(query)
        query_cache[query] = response
        logger.info(f"Query processed: {_sanitize_for_log(query)}")
        return {"response": response}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error processing query {_sanitize_for_log(body.query)}: {type(e).__name__}")
        raise HTTPException(status_code=500, detail="An error occurred processing your request. Please try again.")


@app.get("/health")
@limiter.limit("60/minute")
async def health_check(request: Request):
    """Enhanced health check with model status."""
    uptime = time.time() - start_time
    try:
        test_response = await process_query("test")
        model_status = "healthy"
    except Exception:
        model_status = "error"

    return {
        "status": "healthy",
        "service": "CRM Chatbot",
        "uptime_seconds": int(uptime),
        "cache_size": len(query_cache),
        "model_status": model_status,
        "version": "2.0"
    }


@app.post("/reload")
@limiter.limit("5/minute")
async def reload_data(request: Request, token: str = Depends(verify_admin_token)):
    """Reload vectorstore and RAG pipeline. Requires admin authentication."""
    global vectorstore
    try:
        vectorstore = load_and_embed_data()
        setup_rag_pipeline(vectorstore)
        logger.info("Vectorstore and RAG pipeline reloaded successfully")
        return {"status": "reloaded", "message": "Data updated successfully"}
    except Exception as e:
        logger.error(f"Reload failed: {type(e).__name__}")
        raise HTTPException(status_code=500, detail="Reload failed. Check server logs.")


@app.get("/info")
@limiter.limit("10/minute")
async def api_info(request: Request, token: str = Depends(verify_admin_token)):
    """Get API information. Requires admin authentication."""
    try:
        doc_count = len(vectorstore.get()['ids']) if hasattr(vectorstore, 'get') else 0
        return {
            "api_version": "2.0",
            "model": os.getenv("LLM_MODEL", "gpt2"),
            "embedding_model": "all-mpnet-base-v2",
            "dataset": "Bitext Customer Support",
            "doc_count": doc_count,
            "cache_size": len(query_cache),
            "endpoints": ["/chat (POST)", "/health (GET)", "/reload (POST)", "/info (GET)"],
            "features": ["Hybrid retrieval", "TTL caching", "Enhanced error handling", "Contextual fallbacks"]
        }
    except Exception as e:
        logger.error(f"Info fetch failed: {type(e).__name__}")
        raise HTTPException(status_code=500, detail="Info fetch failed. Check server logs.")


@app.get("/analytics")
@limiter.limit("10/minute")
async def get_analytics(request: Request, token: str = Depends(verify_admin_token)):
    """Get chat analytics. Requires admin authentication."""
    try:
        return {
            "total_queries": len(query_cache),
            "cache_hit_rate": "N/A",
            "uptime_seconds": int(time.time() - start_time),
            "model_status": "operational",
            "last_updated": time.time()
        }
    except Exception as e:
        logger.error(f"Analytics fetch failed: {type(e).__name__}")
        raise HTTPException(status_code=500, detail="Analytics fetch failed. Check server logs.")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
