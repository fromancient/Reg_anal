#!/bin/bash

echo "🚀 Starting eCFR Analyzer..."

# Check if we're in the right directory
if [ ! -f "docker-compose.yml" ]; then
    echo "❌ Please run this script from the project root directory"
    exit 1
fi

# Create necessary directories
mkdir -p backend/data
mkdir -p frontend/node_modules

echo "📦 Building and starting services..."

# Start the services
docker-compose up --build -d

echo "⏳ Waiting for services to be ready..."

# Wait for backend to be ready
echo "🔧 Waiting for backend API..."
until curl -f http://localhost:8000/ > /dev/null 2>&1; do
    sleep 2
done

# Wait for frontend to be ready  
echo "🎨 Waiting for frontend..."
until curl -f http://localhost:3000/ > /dev/null 2>&1; do
    sleep 2
done

echo "✅ Services are ready!"
echo ""
echo "🌐 Frontend: http://localhost:3000"
echo "🔧 Backend API: http://localhost:8000"
echo "📚 API Docs: http://localhost:8000/docs"
echo ""
echo "To stop the services, run: docker-compose down"
echo "To view logs, run: docker-compose logs -f"
