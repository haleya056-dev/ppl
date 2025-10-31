#!/bin/bash
# Service management script

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SERVICES=(
    "websocket-server"
    "screenshot-capture"
    "session-manager"
)

function start_service() {
    local service=$1
    echo "Starting $service..."
    pm2 start "$PROJECT_DIR/backend/$service/server.js" --name "$service"
}

function stop_service() {
    local service=$1
    echo "Stopping $service..."
    pm2 stop "$service"
}

case "$1" in
    start)
        for service in "${SERVICES[@]}"; do
            start_service "$service"
        done
        ;;
    stop)
        for service in "${SERVICES[@]}"; do
            stop_service "$service"
        done
        ;;
    restart)
        for service in "${SERVICES[@]}"; do
            stop_service "$service"
            start_service "$service"
        done
        ;;
    *)
        echo "Usage: $0 {start|stop|restart}"
        exit 1
        ;;
esac

exit 0