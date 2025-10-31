#!/bin/bash

echo "🚀 Starting PayPal Phishing Platform Deployment..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker first."
    exit 1
fi

# Build Docker images
echo "📦 Building Docker images..."
docker-compose build

# Start services
echo "🔧 Starting services..."
docker-compose up -d

# Wait for services to be ready
echo "⏳ Waiting for services to be ready..."
sleep 10

# Check if services are running
if curl -s http://localhost:80 > /dev/null; then
    echo "✅ Phishing service is running on port 80"
else
    echo "❌ Phishing service failed to start"
fi

if curl -s http://localhost:3000 > /dev/null; then
    echo "✅ Dashboard service is running on port 3000"
else
    echo "❌ Dashboard service failed to start"
fi

echo ""
echo "🎯 Deployment Complete!"
echo "🌐 Phishing URL: http://localhost:80"
echo "📊 Dashboard URL: http://localhost:3000"
echo "🔧 Check status: docker-compose ps"