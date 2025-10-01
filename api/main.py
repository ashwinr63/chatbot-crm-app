from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from data.data_loader import load_and_embed_data
from rag.rag_pipeline import setup_rag_pipeline, process_query
import logging
import time
import os
from cachetools import TTLCache
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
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

# CORS middleware for frontend
allowed_origins = [
    "http://localhost:5173",  # Vite dev server
    "http://localhost:3000",  # Docker frontend
    "http://frontend:80",     # Docker internal network
    "https://your-github-username.github.io",  # GitHub Pages
    "https://your-app.vercel.app",  # Vercel
    "https://your-app.railway.app",  # Railway
    "https://your-app.render.com",   # Render
    "https://your-app.fly.dev",      # Fly.io
]

# Add environment-specific origins
if os.getenv("FRONTEND_URL"):
    allowed_origins.append(os.getenv("FRONTEND_URL"))

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_methods=["*"],
    allow_headers=["*"],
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

@app.post("/chat")
async def chat(request: QueryRequest):
    """Process user queries with RAG pipeline."""
    try:
        query = request.query.strip()
        if not query or len(query) > 500:
            raise HTTPException(status_code=400, detail="Invalid query")

        if query in query_cache:
            logger.info(f"Cached response for query: {query}")
            return {"response": query_cache[query]}

        response = await process_query(query)
        query_cache[query] = response
        logger.info(f"Query: {query} | Response: {response}")
        return {"response": response}
    except Exception as e:
        logger.error(f"Error for query '{request.query}': {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error processing query: {str(e)}. Please try again.")

@app.get("/health")
async def health_check():
    """Enhanced health check with model status."""
    uptime = time.time() - start_time
    try:
        # Check if RAG pipeline is working
        test_response = await process_query("test")
        model_status = "healthy"
    except Exception as e:
        model_status = f"error: {str(e)}"
    
    return {
        "status": "healthy",
        "service": "CRM Chatbot",
        "uptime_seconds": int(uptime),
        "cache_size": len(query_cache),
        "model_status": model_status,
        "version": "2.0"
    }

@app.post("/reload")
async def reload_data():
    """Reload vectorstore and RAG pipeline."""
    global vectorstore
    try:
        vectorstore = load_and_embed_data()
        setup_rag_pipeline(vectorstore)
        logger.info("Vectorstore and RAG pipeline reloaded successfully")
        return {"status": "reloaded", "message": "Data updated successfully"}
    except Exception as e:
        logger.error(f"Reload failed: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Reload failed: {str(e)}")

@app.get("/info")
async def api_info():
    """Get API information, including dataset size and model details."""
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
        logger.error(f"Info fetch failed: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Info fetch failed: {str(e)}")

@app.get("/analytics")
async def get_analytics():
    """Get chat analytics and insights."""
    try:
        # Basic analytics - can be enhanced with database storage
        return {
            "total_queries": len(query_cache),
            "cache_hit_rate": "N/A",  # Would need request tracking
            "uptime_seconds": int(time.time() - start_time),
            "model_status": "operational",
            "last_updated": time.time()
        }
    except Exception as e:
        logger.error(f"Analytics fetch failed: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Analytics fetch failed: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)