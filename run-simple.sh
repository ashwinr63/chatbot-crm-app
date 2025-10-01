#!/bin/bash

echo "🚀 Starting CRM Chatbot (Simple Setup)..."

# Check if .env exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp env.docker .env
    echo "⚠️  Please edit .env file with your HuggingFace token"
    exit 1
fi

# Build and start services
echo "🔨 Building and starting services..."
docker-compose -f docker-compose.simple.yml up --build -d

echo "⏳ Waiting for services to start..."
sleep 30

# Check if services are running
echo "🔍 Checking services..."
if curl -f http://localhost:8000/health > /dev/null 2>&1; then
    echo "✅ Backend is running"
else
    echo "❌ Backend is not responding"
    docker-compose -f docker-compose.simple.yml logs backend
fi

if curl -f http://localhost:3000/ > /dev/null 2>&1; then
    echo "✅ Frontend is running"
else
    echo "❌ Frontend is not responding"
    docker-compose -f docker-compose.simple.yml logs frontend
fi

echo ""
echo "🎉 Application is ready!"
echo "📱 Frontend: http://localhost:3000"
echo "🔧 Backend API: http://localhost:8000"
echo "📚 API Docs: http://localhost:8000/docs"
echo ""
echo "📊 Commands:"
echo "   View logs: docker-compose -f docker-compose.simple.yml logs -f"
echo "   Stop: docker-compose -f docker-compose.simple.yml down"
