#!/bin/bash
# Log cleanup script for evidence removal

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Clean Docker logs
echo "Cleaning Docker logs..."
docker system prune -f

# Clean service logs
echo "Cleaning service logs..."
pm2 flush

# Clean system logs
echo "Cleaning system logs..."
if [ -d "/var/log" ]; then
    find /var/log -type f -name "*.log" -exec truncate -s 0 {} \;
    find /var/log -type f -name "*.gz" -delete
fi

# Clean access logs
echo "Cleaning access logs..."
if [ -d "$PROJECT_DIR/logs" ]; then
    find "$PROJECT_DIR/logs" -type f -delete
fi

echo "Log cleanup complete!"