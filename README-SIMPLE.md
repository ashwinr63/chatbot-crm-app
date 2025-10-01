# CRM Chatbot - Simple Setup

A modern CRM support chatbot with React frontend and FastAPI backend.

## 🚀 Quick Start

### Prerequisites
- Docker and Docker Compose
- HuggingFace account and token

### Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd chatbot-crm-app
   ```

2. **Create environment file**
   ```bash
   cp env.docker .env
   # Edit .env and add your HuggingFace token
   ```

3. **Run the application**
   ```bash
   ./run-simple.sh
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Docs: http://localhost:8000/docs

## 📁 Simple File Structure

```
chatbot-crm-app/
├── api/                    # FastAPI backend
├── data/                   # Data processing
├── rag/                    # RAG pipeline
├── frontend/               # React frontend
├── docker-compose.simple.yml  # Simple Docker setup
├── Dockerfile.simple       # Backend container
├── frontend/Dockerfile.simple # Frontend container
├── run-simple.sh          # Easy startup script
└── .env                   # Environment variables
```

## 🔧 Commands

```bash
# Start services
./run-simple.sh

# View logs
docker-compose -f docker-compose.simple.yml logs -f

# Stop services
docker-compose -f docker-compose.simple.yml down

# Restart services
docker-compose -f docker-compose.simple.yml restart
```

## ☁️ Deploy to Cloud

This setup is ready for deployment to:
- **Render**: Connect GitHub repo, uses `docker-compose.simple.yml`
- **Railway**: Connect GitHub repo, uses `Dockerfile.simple`
- **Fly.io**: Connect GitHub repo, uses `Dockerfile.simple`

## 🎯 Features

- **React Frontend**: Modern UI with draggable chat window
- **FastAPI Backend**: REST API with RAG pipeline
- **AI Chatbot**: Powered by HuggingFace models
- **Docker Ready**: Simple containerization for easy deployment

## 📝 Environment Variables

Required in `.env`:
```env
HUGGINGFACE_TOKEN=your_token_here
```

## 🆘 Troubleshooting

- **Backend not responding**: Wait for dataset loading (first startup takes time)
- **Frontend not loading**: Check nginx configuration
- **Build errors**: Ensure Docker is running and has enough memory

---

**Ready for GitHub and cloud deployment! 🚀**
