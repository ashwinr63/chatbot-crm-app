# 🚀 Deployment Guide

This guide covers multiple deployment options for the CRM Chatbot application.

## 📋 Prerequisites

- Docker and Docker Compose installed
- Git repository access
- HuggingFace account and token

## 🐳 Local Docker Deployment

### Quick Start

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

### Access Points
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

### Management Commands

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

## ☁️ Cloud Platform Deployments

### 1. Railway

Railway provides easy deployment with automatic scaling.

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login to Railway
railway login

# Deploy
railway up
```

**Configuration**: Uses `railway.json` for deployment settings.

### 2. Render

Render offers simple deployment with automatic SSL.

```bash
# Connect your GitHub repository to Render
# Render will automatically detect render.yaml and deploy
```

**Configuration**: Uses `render.yaml` for service configuration.

### 3. Fly.io

Fly.io provides global deployment with edge computing.

```bash
# Install Fly CLI
curl -L https://fly.io/install.sh | sh

# Login to Fly
fly auth login

# Deploy
fly deploy
```

**Configuration**: Uses `fly.toml` and `Dockerfile.fly`.

### 4. Vercel (Frontend Only)

Vercel is perfect for frontend deployment.

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy frontend
cd frontend
vercel

# Deploy backend separately (Railway/Render/Fly.io)
```

**Configuration**: Uses `vercel.json` for frontend deployment.

## 🔧 Environment Variables

### Required Variables

```env
HUGGINGFACE_TOKEN=your_huggingface_token_here
```

### Optional Variables

```env
LLM_MODEL=gpt2
EMBEDDING_MODEL=sentence-transformers/all-mpnet-base-v2
LOG_LEVEL=INFO
CACHE_TTL=3600
```

## 📊 Production Considerations

### 1. Resource Requirements

- **Backend**: Minimum 1GB RAM, 1 CPU core
- **Frontend**: Minimum 256MB RAM, 0.25 CPU core
- **Storage**: 2GB for models and cache

### 2. Scaling

- **Horizontal**: Deploy multiple backend instances
- **Vertical**: Increase CPU/RAM for better performance
- **Caching**: Use Redis for distributed caching

### 3. Monitoring

- **Health Checks**: Built-in health endpoints
- **Logging**: Structured logging with timestamps
- **Metrics**: Response times and error rates

### 4. Security

- **HTTPS**: Enable SSL/TLS certificates
- **CORS**: Configure allowed origins
- **Rate Limiting**: Implement request throttling
- **Secrets**: Use environment variables for sensitive data

## 🚨 Troubleshooting

### Common Issues

1. **Out of Memory**
   - Increase container memory limits
   - Use smaller models (gpt2 instead of larger models)

2. **Slow Startup**
   - Pre-build Docker images
   - Use model caching

3. **CORS Errors**
   - Update CORS origins in backend
   - Check proxy configuration

4. **Health Check Failures**
   - Verify port configuration
   - Check service dependencies

### Debug Commands

```bash
# Check container status
docker-compose ps

# View detailed logs
docker-compose logs --tail=100 -f

# Access container shell
docker-compose exec backend /bin/bash

# Check resource usage
docker stats
```

## 📈 Performance Optimization

### 1. Backend Optimization

- **Model Caching**: Cache loaded models
- **Response Caching**: Use TTL cache for queries
- **Connection Pooling**: Reuse database connections
- **Async Processing**: Use async/await patterns

### 2. Frontend Optimization

- **Code Splitting**: Lazy load components
- **Image Optimization**: Compress and optimize images
- **CDN**: Use Content Delivery Network
- **Caching**: Implement browser caching

### 3. Infrastructure Optimization

- **Load Balancing**: Distribute traffic across instances
- **Auto Scaling**: Scale based on demand
- **Database Optimization**: Use connection pooling
- **Monitoring**: Implement comprehensive monitoring

## 🔄 CI/CD Pipeline

### GitHub Actions Example

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Railway
        run: railway up
        env:
          RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}
```

## 📞 Support

For deployment issues:

1. Check the troubleshooting section
2. Review platform-specific documentation
3. Check application logs
4. Contact the development team

---

**Happy Deploying! 🚀**
