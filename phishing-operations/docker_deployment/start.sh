#!/bin/bash

echo "🚀 Starting deployment process..."

# Check Docker status
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Starting Docker..."
    sudo service docker start
    sleep 5
fi

# Navigate to the correct directory
cd "$(dirname "$0")"

# Build and start containers
echo "🏗️ Building containers..."
docker compose -f docker-compose.yml build --no-cache

echo "🚀 Starting services..."
docker compose -f docker-compose.yml up -d

# Wait for services to initialize
echo "⏳ Waiting for services to initialize..."
sleep 15

# Check container status
containers=("phishing-platform")
for container in "${containers[@]}"; do
    if [ "$(docker ps -q -f name=$container)" ]; then
        echo "✅ $container is running"
    else
        echo "❌ $container failed to start"
        exit 1
    fi
done

echo "
🎉 Deployment complete!

Access Information:
🌐 Phishing Platform: http://localhost
📊 Dashboard: http://localhost:3000
🔌 WebSocket: ws://localhost:8080
🎯 BeEF Panel: http://localhost:3333
🐟 SocialFish: http://localhost:5000

Useful Commands:
📊 View logs: docker compose logs -f
🔍 Container status: docker compose ps
🛑 Stop services: docker compose down
"