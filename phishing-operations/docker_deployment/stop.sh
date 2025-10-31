#!/bin/bash

echo "🛑 Stopping all services..."

# Navigate to the correct directory
cd "$(dirname "$0")"

# Stop all containers
docker compose -f docker-compose.yml down

echo "✅ All services stopped successfully"