# CRM Chatbot Application

A modern, intelligent CRM support chatbot built with React, TypeScript, FastAPI, and AI/ML technologies. Features a beautiful, draggable chat interface with semantic search capabilities powered by HuggingFace models and FAISS vector store.

![CRM Chatbot](https://img.shields.io/badge/React-19.1.1-blue) ![FastAPI](https://img.shields.io/badge/FastAPI-2.0-green) ![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1.13-cyan)

## 🚀 Features

### Frontend
- **Modern React UI** with TypeScript and TailwindCSS
- **Draggable & Resizable Chat Window** with smooth animations
- **Responsive Design** that works on all devices
- **Real-time Chat Interface** with typing indicators
- **Interactive Dashboard** with system analytics
- **Context-aware Conversations** with conversation memory
- **Suggested Actions** for better user experience

### Backend
- **FastAPI REST API** with automatic documentation
- **RAG (Retrieval-Augmented Generation)** pipeline
- **Semantic Search** using FAISS vector store
- **HuggingFace Integration** for embeddings and language models
- **Intelligent Caching** with TTL for performance
- **Comprehensive Logging** and error handling
- **Health Monitoring** and analytics endpoints

### AI/ML Capabilities
- **Bitext Customer Support Dataset** for training
- **Sentence Transformers** for semantic embeddings
- **Hybrid Retrieval** (semantic + keyword search)
- **Contextual Fallbacks** for better response quality
- **Conversation Memory** with localStorage persistence

## 📋 Prerequisites

Before running the application, ensure you have:

- **Python 3.8+** installed
- **Node.js 18+** and npm installed
- **Git** for version control
- **HuggingFace Account** (for model access)

## 🛠️ Installation

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd chatbot-crm-app
```

### 2. Backend Setup

#### Create Virtual Environment
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

#### Install Python Dependencies
```bash
pip install -r requirements.txt
```

#### Environment Configuration
```bash
# Copy the example environment file
cp env.example .env

# Edit .env file with your HuggingFace token
# Get your token from: https://huggingface.co/settings/tokens
```

**Required Environment Variables:**
```env
HUGGINGFACE_TOKEN=your_huggingface_token_here
LLM_MODEL=gpt2
EMBEDDING_MODEL=sentence-transformers/all-mpnet-base-v2
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

## 🚀 Running the Application

### Option 1: Docker Deployment (Recommended)

#### Quick Start with Docker
```bash
# Clone the repository
git clone <your-repository-url>
cd chatbot-crm-app

# Copy environment file
cp env.docker .env
# Edit .env with your HuggingFace token

# Deploy using the script
./deploy.sh

# OR manually
docker-compose up --build -d
```

#### Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

#### Docker Management Commands
```bash
# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Restart services
docker-compose restart

# Clean up
docker-compose down -v
```

### Option 2: Manual Setup

#### Start Backend (Terminal 1)
```bash
# From project root
python service.py
# OR
uvicorn api.main:app --host 127.0.0.1 --port 8000
```

#### Start Frontend (Terminal 2)
```bash
# From frontend directory
cd frontend
npm run dev
```

#### Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

### Option 3: Use the Batch Script (Windows)
```bash
# From project root
run.bat
```

## 📁 Project Structure

```
chatbot-crm-app/
├── api/                    # FastAPI backend
│   └── main.py            # Main API application
├── data/                  # Data processing
│   └── data_loader.py     # Dataset loading and embedding
├── rag/                   # RAG pipeline
│   └── rag_pipeline.py    # Query processing and retrieval
├── frontend/              # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── contexts/      # React context providers
│   │   ├── api/          # API client configuration
│   │   └── services/     # API service functions
│   ├── package.json
│   ├── Dockerfile        # Frontend container
│   └── nginx.conf        # Nginx configuration
├── nginx/                 # Nginx reverse proxy
│   └── nginx.conf        # Production nginx config
├── requirements.txt       # Python dependencies
├── Dockerfile.backend    # Backend container
├── docker-compose.yml    # Development orchestration
├── docker-compose.prod.yml # Production orchestration
├── Makefile              # Development commands
├── deploy.sh             # Deployment script
├── .env                   # Environment variables (create from env.docker)
├── .gitignore            # Git ignore rules
└── README.md             # This file
```

## 🔧 Configuration

### Backend Configuration

The backend can be configured through environment variables:

```env
# API Configuration
API_HOST=127.0.0.1
API_PORT=8000

# Model Configuration
LLM_MODEL=gpt2
EMBEDDING_MODEL=sentence-transformers/all-mpnet-base-v2

# Cache Configuration
CACHE_TTL=3600

# Logging
LOG_LEVEL=INFO
```

### Frontend Configuration

The frontend uses Vite for development and building:

```typescript
// vite.config.ts
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
})
```

## 📚 API Endpoints

### Core Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/chat` | Process user queries with RAG pipeline |
| `GET` | `/health` | Health check with model status |
| `GET` | `/info` | API information and dataset details |
| `GET` | `/analytics` | Chat analytics and insights |
| `POST` | `/reload` | Reload vectorstore and RAG pipeline |

### Example API Usage

```bash
# Send a chat message
curl -X POST "http://localhost:8000/chat" \
  -H "Content-Type: application/json" \
  -d '{"query": "How can I reset my password?"}'

# Check health status
curl "http://localhost:8000/health"

# Get API information
curl "http://localhost:8000/info"
```

## 🎯 Usage Guide

### For Users

1. **Open the Application**: Navigate to http://localhost:5173
2. **Start Chatting**: Click the chat bubble in the bottom-right corner
3. **Ask Questions**: Type your CRM-related questions
4. **Use Dashboard**: View system status and analytics
5. **Drag & Resize**: Move and resize the chat window as needed

### For Developers

1. **API Integration**: Use the FastAPI endpoints for custom integrations
2. **Custom Models**: Modify the LLM model in environment variables
3. **Dataset Updates**: Use the `/reload` endpoint to refresh data
4. **Frontend Customization**: Modify React components in `frontend/src/`

## 🔍 Troubleshooting

### Common Issues

#### Backend Issues

**Issue**: `ModuleNotFoundError` for HuggingFace models
```bash
# Solution: Ensure HuggingFace token is set
export HUGGINGFACE_TOKEN=your_token_here
# Or add to .env file
```

**Issue**: `CUDA out of memory` errors
```bash
# Solution: Use CPU instead of GPU
# Set in .env: LLM_MODEL=gpt2 (CPU-compatible)
```

**Issue**: `FAISS index not found`
```bash
# Solution: Let the application create the index on first run
# The index will be automatically generated from the dataset
```

#### Frontend Issues

**Issue**: `Cannot connect to backend`
```bash
# Solution: Ensure backend is running on port 8000
# Check vite.config.ts proxy configuration
```

**Issue**: `Build errors with TypeScript`
```bash
# Solution: Check for type errors
cd frontend
npm run build
```

### Performance Optimization

1. **Enable GPU**: Set `CUDA_VISIBLE_DEVICES=0` for GPU acceleration
2. **Increase Cache**: Modify `CACHE_TTL` in environment variables
3. **Optimize Chunking**: Adjust chunk size in `data_loader.py`
4. **Use Smaller Models**: Switch to lighter models for faster inference

## 🧪 Testing

### Backend Testing
```bash
# Test RAG pipeline
python test_rag.py

# Test API endpoints
curl http://localhost:8000/health
```

### Frontend Testing
```bash
cd frontend
npm run build
npm run preview
```

## 📈 Monitoring

### Logs
- **Backend Logs**: `crm_logs.txt`
- **Application Logs**: Check console output
- **Error Tracking**: Monitor FastAPI error responses

### Analytics
- **Query Analytics**: Available via `/analytics` endpoint
- **Performance Metrics**: Monitor response times
- **Cache Hit Rates**: Track cache effectiveness

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **HuggingFace** for providing the models and datasets
- **LangChain** for the RAG pipeline framework
- **FastAPI** for the excellent web framework
- **React** and **TypeScript** for the frontend
- **TailwindCSS** for the beautiful styling
- **Bitext** for the customer support dataset

## 🐳 Docker Deployment

### Quick Start with Docker

The easiest way to run the application is using Docker Compose:

```bash
# Clone the repository
git clone <your-repository-url>
cd chatbot-crm-app

# Copy environment file
cp env.docker .env
# Edit .env with your HuggingFace token

# Start the application
make dev
# OR
docker-compose up --build

# Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# API Docs: http://localhost:8000/docs
```

### Docker Commands

```bash
# Build containers
make build

# Start services
make up

# View logs
make logs

# Stop services
make down

# Clean up
make clean

# Production deployment
make prod
```

### Environment Variables

Create a `.env` file with the following variables:

```env
HUGGINGFACE_TOKEN=your_huggingface_token_here
LLM_MODEL=gpt2
EMBEDDING_MODEL=sentence-transformers/all-mpnet-base-v2
LOG_LEVEL=INFO
CACHE_TTL=3600
```

### Production Deployment

For production deployment:

```bash
# Use production compose file
docker-compose -f docker-compose.prod.yml up -d

# With nginx reverse proxy
docker-compose -f docker-compose.prod.yml -f docker-compose.nginx.yml up -d
```

### Container Details

- **Backend**: FastAPI application with RAG pipeline
- **Frontend**: React application served by Nginx
- **Network**: Internal Docker network for service communication
- **Volumes**: Persistent storage for FAISS index and logs
- **Health Checks**: Automatic health monitoring for both services

## ☁️ Cloud Deployment

### Supported Platforms

- **Railway**: Easy deployment with automatic scaling
- **Render**: Simple deployment with automatic SSL
- **Fly.io**: Global deployment with edge computing
- **Vercel**: Frontend deployment with serverless functions

### Deployment Scripts

```bash
# Railway deployment
railway up

# Render deployment
# Connect GitHub repository to Render

# Fly.io deployment
fly deploy

# Vercel deployment
vercel
```

For detailed cloud deployment instructions, see [DEPLOYMENT.md](DEPLOYMENT.md).

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Troubleshooting](#troubleshooting) section
2. Review the [API Documentation](http://localhost:8000/docs)
3. Check the [Deployment Guide](DEPLOYMENT.md)
4. Open an issue on GitHub
5. Contact the development team

---

**Happy Chatting! 🚀**
