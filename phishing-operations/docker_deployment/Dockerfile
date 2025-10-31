FROM node:18-alpine

# Install required packages
RUN apk add --no-cache \
    python3 \
    py3-pip \
    git \
    curl \
    wget \
    bash \
    supervisor

# Setup working directory
WORKDIR /app

# Copy package files first
COPY package*.json ./

# Install Node.js dependencies
RUN npm install

# Setup directory structure
RUN mkdir -p /app/data-storage /app/frontend /app/backend /app/hacker-dashboard /app/logs

# Copy application code with correct paths
COPY . /app/
COPY frontend/ /app/frontend/
COPY backend/ /app/backend/
COPY hacker-dashboard/ /app/hacker-dashboard/

# Install Python dependencies if they exist
RUN if [ -f /app/frontend/socialfish/requirements.txt ]; then \
    pip3 install -r /app/frontend/socialfish/requirements.txt; \
    fi

# Setup supervisor
COPY docker_deployment/supervisord.conf /etc/supervisor/conf.d/supervisord.conf# Create necessary directories and set permissions
RUN mkdir -p /app/data/credentials /app/data/sessions /app/data/alerts && \
    chmod -R 755 /app && \
    chown -R node:node /app

# Switch to non-root user
USER node

# Expose ports
EXPOSE 80 443 8080 3000 8081

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:80/ || exit 1

# Start supervisor
CMD ["/usr/bin/supervisord", "-c", "/etc/supervisor/conf.d/supervisord.conf"]