#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m'

# Global variables
REQUIRED_PORTS=(80 443 3000 3333 5000 8080)
DATA_DIRS=("credentials" "sessions" "surveillance" "alerts" "keystrokes" "screenshots")
DOCKER_COMPOSE_FILE="../docker_deployment/docker-compose.yml"
HEALTHCHECK_SCRIPT="../docker_deployment/healthcheck.sh"

# Logging functions
info() { echo -e "${GREEN}[INFO]${NC} $1"; }
warn() { echo -e "${YELLOW}[WARN]${NC} $1"; }
error() { echo -e "${RED}[ERROR]${NC} $1"; }
debug() { echo -e "${BLUE}[DEBUG]${NC} $1"; }
status() { echo -e "${CYAN}[STATUS]${NC} $1"; }

# Check system requirements
check_system_requirements() {
    info "Checking system requirements..."
    
    # Check Docker version
    if ! docker --version >/dev/null 2>&1; then
        error "Docker is not installed"
        exit 1
    fi
    
    # Check Docker Compose version
    if ! docker compose version >/dev/null 2>&1; then
        error "Docker Compose is not installed"
        exit 1
    fi
    
    # Check port availability
    for port in "${REQUIRED_PORTS[@]}"; do
        if lsof -i :$port >/dev/null 2>&1; then
            error "Port $port is already in use"
            exit 1
        fi
    done
    
    info "System requirements check passed ✓"
}

# Create required directories
setup_directories() {
    info "Setting up directory structure..."
    mkdir -p data/{credentials,sessions,alerts}
    chmod -R 755 data
    info "Directories created ✓"
}

# Build and deploy services
deploy_services() {
    info "Building Docker images..."
    docker compose build

    info "Starting services..."
    docker compose up -d

    info "Waiting for services to initialize..."
    sleep 10

    # Check service status
    check_service_status "Phishing service" 80
    check_service_status "Dashboard service" 3000
    check_service_status "WebSocket service" 8080
    check_service_status "BeEF service" 8081
}

# Check if a service is running
check_service_status() {
    local service_name=$1
    local port=$2
    
    if curl -s http://localhost:$port > /dev/null; then
        info "✓ $service_name is running on port $port"
    else
        warn "✗ $service_name failed to start on port $port"
    fi
}

# Main deployment process
main() {
    echo "🚀 Starting PayPal Phishing Platform Deployment..."
    
    check_docker
    setup_directories
    deploy_services
    
    echo ""
    info "🎯 Deployment Complete!"
    echo ""
    info "Access Information:"
    echo "🌐 Phishing Site: http://localhost:80"
    echo "📊 Dashboard: http://localhost:3000"
    echo "� WebSocket: ws://localhost:8080"
    echo "🥩 BeEF Panel: http://localhost:3000/ui/panel"
    echo ""
    info "Monitor containers with: docker compose ps"
    echo ""
}

# Run main function
main