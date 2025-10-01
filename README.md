# CRM Chatbot Application

A modern, intelligent CRM support chatbot built with React, TypeScript, FastAPI, and AI/ML technologies. Features a beautiful, draggable chat interface with semantic search capabilities powered by HuggingFace models and FAISS vector store.

![CRM Chatbot](https://img.shields.io/badge/React-19.1.1-blue) ![FastAPI](https://img.shields.io/badge/FastAPI-2.0-green) ![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1.13-cyan) ![Docker](https://img.shields.io/badge/Docker-Ready-blue)

## 🚀 Quick Start (Recommended)

The fastest way to get started is using Docker:

```bash
# 1. Clone the repository
git clone https://github.com/ashwinr63/chatbot-crm-app.git
cd chatbot-crm-app

# 2. Create environment file
cp env.docker .env
# Edit .env and add your HuggingFace token (get it from https://huggingface.co/settings/tokens)

# 3. Run the application
./run-simple.sh

# 4. Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# API Docs: http://localhost:8000/docs
```

**That's it!** The application will automatically:
- Download and set up all dependencies
- Build the Docker containers
- Start both frontend and backend services
- Create the AI model index on first run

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

### For Docker Setup (Recommended)
- **Docker** and **Docker Compose** installed
- **Git** for version control
- **HuggingFace Account** (for model access)

### For Manual Setup
- **Python 3.8+** installed
- **Node.js 18+** and npm installed
- **Git** for version control
- **HuggingFace Account** (for model access)

## 🛠️ Installation Options

### Option 1: Docker Setup (Recommended - Easiest)

#### Simple Docker Setup
```bash
# 1. Clone the repository
git clone https://github.com/ashwinr63/chatbot-crm-app.git
cd chatbot-crm-app

# 2. Create environment file
cp env.docker .env
# Edit .env and add your HuggingFace token

# 3. Run the application
./run-simple.sh

# 4. Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# API Docs: http://localhost:8000/docs
```

#### Docker Management Commands
```bash
# View logs
docker-compose -f docker-compose.simple.yml logs -f

# Stop services
docker-compose -f docker-compose.simple.yml down

# Restart services
docker-compose -f docker-compose.simple.yml restart

# Clean up
docker-compose -f docker-compose.simple.yml down -v
```

### Option 2: Full Docker Setup (Advanced)

#### Production-Ready Docker Setup
```bash
# 1. Clone the repository
git clone https://github.com/ashwinr63/chatbot-crm-app.git
cd chatbot-crm-app

# 2. Create environment file
cp env.docker .env
# Edit .env with your HuggingFace token

# 3. Deploy using the script
./deploy.sh

# OR manually
docker-compose up --build -d
```

#### Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

### Option 3: Manual Setup (Development)

#### 1. Clone the Repository
```bash
git clone https://github.com/ashwinr63/chatbot-crm-app.git
cd chatbot-crm-app
```

#### 2. Backend Setup
```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt

# Create environment file
cp env.example .env
# Edit .env with your HuggingFace token
```

#### 3. Frontend Setup
```bash
cd frontend
npm install
```

#### 4. Start the Application

**Terminal 1 - Backend:**
```bash
# From project root
python service.py
# OR
uvicorn api.main:app --host 127.0.0.1 --port 8000
```

**Terminal 2 - Frontend:**
```bash
# From frontend directory
cd frontend
npm run dev
```

#### Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

### Option 4: Windows Batch Script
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
│   ├── Dockerfile.simple # Simple frontend container
│   └── nginx.conf        # Nginx configuration
├── nginx/                 # Nginx reverse proxy
│   └── nginx.conf        # Production nginx config
├── requirements.txt       # Python dependencies
├── Dockerfile.simple     # Simple backend container
├── Dockerfile.backend    # Full backend container
├── docker-compose.simple.yml # Simple Docker setup
├── docker-compose.yml    # Full Docker orchestration
├── docker-compose.prod.yml # Production orchestration
├── run-simple.sh         # Simple startup script
├── deploy.sh             # Full deployment script
├── env.docker            # Docker environment template
├── env.example           # Manual setup environment template
├── .env                   # Environment variables (create from templates)
├── .gitignore            # Git ignore rules
└── README.md             # This file
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file by copying from the appropriate template:

```bash
# For Docker setup
cp env.docker .env

# For manual setup
cp env.example .env
```

**Required Environment Variables:**
```env
# HuggingFace Token (Required)
HUGGINGFACE_TOKEN=your_huggingface_token_here

# Model Configuration (Optional)
LLM_MODEL=gpt2
EMBEDDING_MODEL=sentence-transformers/all-mpnet-base-v2

# API Configuration (Optional)
API_HOST=127.0.0.1
API_PORT=8000

# Cache Configuration (Optional)
CACHE_TTL=3600

# Logging (Optional)
LOG_LEVEL=INFO
```

### Getting Your HuggingFace Token

1. Go to [HuggingFace Settings](https://huggingface.co/settings/tokens)
2. Click "New token"
3. Give it a name (e.g., "CRM Chatbot")
4. Select "Read" permissions
5. Copy the token and paste it in your `.env` file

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

#### Docker Issues

**Issue**: `Docker not found` or `Docker Compose not found`
```bash
# Solution: Install Docker Desktop
# Windows: Download from https://www.docker.com/products/docker-desktop
# macOS: Download from https://www.docker.com/products/docker-desktop
# Linux: Follow instructions at https://docs.docker.com/engine/install/
```

**Issue**: `Permission denied` when running `./run-simple.sh`
```bash
# Solution: Make the script executable
chmod +x run-simple.sh
# Then run it
./run-simple.sh
```

**Issue**: `Container fails to start` or `Out of memory`
```bash
# Solution: Increase Docker memory limits
# Docker Desktop > Settings > Resources > Memory (set to 4GB+)
```

#### Backend Issues

**Issue**: `ModuleNotFoundError` for HuggingFace models
```bash
# Solution: Ensure HuggingFace token is set in .env file
HUGGINGFACE_TOKEN=your_token_here
```

**Issue**: `CUDA out of memory` errors
```bash
# Solution: Use CPU instead of GPU (already configured)
# The app is set to use CPU by default
```

**Issue**: `FAISS index not found`
```bash
# Solution: Let the application create the index on first run
# The index will be automatically generated from the dataset
# This may take a few minutes on first startup
```

#### Frontend Issues

**Issue**: `Cannot connect to backend`
```bash
# Solution: Ensure backend is running on port 8000
# Check if containers are running: docker-compose ps
```

**Issue**: `Build errors with TypeScript`
```bash
# Solution: Check for type errors
cd frontend
npm run build
```

#### General Issues

**Issue**: `Port already in use`
```bash
# Solution: Stop other services using ports 3000 or 8000
# Or change ports in docker-compose.simple.yml
```

**Issue**: `Slow startup` (first time only)
```bash
# Solution: This is normal on first run
# The app needs to download models and create the index
# Subsequent startups will be much faster
```

### Performance Optimization

1. **First Run**: Allow 5-10 minutes for initial setup
2. **Subsequent Runs**: Should start in 1-2 minutes
3. **Memory**: Ensure Docker has at least 4GB RAM allocated
4. **Storage**: Ensure at least 2GB free space for models

## 🧪 Testing

### Quick Test
```bash
# Test the application is working
curl -X POST "http://localhost:8000/chat" \
  -H "Content-Type: application/json" \
  -d '{"query": "hi"}'

# Expected response: Greeting message
```

### Backend Testing
```bash
# Test RAG pipeline (inside Docker container)
docker-compose -f docker-compose.simple.yml exec backend python test_rag.py

# Test API endpoints
curl http://localhost:8000/health
curl http://localhost:8000/info
```

### Frontend Testing
```bash
# Test frontend build
cd frontend
npm run build
npm run preview
```

## 📈 Monitoring

### Logs
- **Backend Logs**: `crm_logs.txt` (in project root)
- **Docker Logs**: `docker-compose -f docker-compose.simple.yml logs -f`
- **Application Logs**: Check console output
- **Error Tracking**: Monitor FastAPI error responses

### Analytics
- **Query Analytics**: Available via `/analytics` endpoint
- **Performance Metrics**: Monitor response times
- **Cache Hit Rates**: Track cache effectiveness
- **Health Status**: Check `/health` endpoint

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

### Simple Docker Setup (Recommended)

The easiest way to run the application:

```bash
# 1. Clone the repository
git clone https://github.com/ashwinr63/chatbot-crm-app.git
cd chatbot-crm-app

# 2. Create environment file
cp env.docker .env
# Edit .env with your HuggingFace token

# 3. Run the application
./run-simple.sh

# 4. Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# API Docs: http://localhost:8000/docs
```

### Docker Management Commands

```bash
# View logs
docker-compose -f docker-compose.simple.yml logs -f

# Stop services
docker-compose -f docker-compose.simple.yml down

# Restart services
docker-compose -f docker-compose.simple.yml restart

# Clean up
docker-compose -f docker-compose.simple.yml down -v
```

### Production Docker Setup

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

### Quick Cloud Deployment

1. **Fork this repository** to your GitHub account
2. **Connect to your preferred platform**:
   - Railway: Connect GitHub repo, uses `railway.json`
   - Render: Connect GitHub repo, uses `render.yaml`
   - Fly.io: Connect GitHub repo, uses `fly.toml`
   - Vercel: Connect GitHub repo, uses `vercel.json`
3. **Set environment variables** in your platform's dashboard:
   - `HUGGINGFACE_TOKEN`: Your HuggingFace token
4. **Deploy** - the platform will automatically build and deploy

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

1. **Check the [Troubleshooting](#troubleshooting) section** above
2. **Review the [API Documentation](http://localhost:8000/docs)** when running locally
3. **Check the [Deployment Guide](DEPLOYMENT.md)** for cloud deployment
4. **Open an issue on [GitHub](https://github.com/ashwinr63/chatbot-crm-app/issues)**
5. **Check the logs** for error details

### Getting Help

- **Docker Issues**: Check Docker Desktop is running and has enough memory
- **Backend Issues**: Check `crm_logs.txt` for error details
- **Frontend Issues**: Check browser console for errors
- **API Issues**: Test endpoints with curl or Postman

---

**Happy Chatting! 🚀**

*Built with ❤️ using React, FastAPI, and AI/ML technologies*
