#!/bin/bash

# Health check script for phishing platform components

check_port() {
    local port=$1
    local service=$2
    nc -z localhost $port
    if [ $? -eq 0 ]; then
        echo "[✓] $service is running on port $port"
    else
        echo "[✗] $service is not running on port $port"
        exit 1
    fi
}

# Check core services
check_port 8080 "WebSocket Server"
check_port 3000 "Dashboard"
check_port 3333 "BeEF"
check_port 5000 "SocialFish"

# Check data directories
required_dirs=(
    "/app/data/credentials"
    "/app/data/sessions"
    "/app/data/surveillance"
    "/app/logs"
)

for dir in "${required_dirs[@]}"; do
    if [ -d "$dir" ]; then
        echo "[✓] Directory exists: $dir"
    else
        echo "[✗] Directory missing: $dir"
        exit 1
    fi
done

# Check supervisor processes
supervisorctl status all | while read line; do
    if [[ $line == *"RUNNING"* ]]; then
        echo "[✓] Service running: $(echo $line | cut -d' ' -f1)"
    else
        echo "[✗] Service not running: $(echo $line | cut -d' ' -f1)"
        exit 1
    fi
done

echo "All health checks passed successfully!"
exit 0