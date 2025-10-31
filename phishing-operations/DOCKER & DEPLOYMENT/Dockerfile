FROM node:18-alpine

# Install required packages
RUN apk add --no-cache \
    python3 \
    py3-pip \
    git \
    curl \
    wget \
    bash \
    supervisor \
    ruby \
    ruby-dev \
    build-base \
    openssl \
    openssl-dev

# Setup working directory
WORKDIR /app

# Copy package files first
COPY package*.json ./

# Install Node.js dependencies
RUN npm install

# Install BeEF dependencies
RUN gem install bundler && \
    gem install rack -v 2.2.3

# Setup directory structure
RUN mkdir -p /app/data/{credentials,sessions,surveillance,alerts,keystrokes,screenshots} \
    /app/logs \
    /app/frontend \
    /app/backend \
    /app/hacker-dashboard

# Copy application code
COPY . .

# Install Python dependencies for SocialFish
RUN if [ -f frontend/socialfish/requirements.txt ]; then \
    pip3 install -r frontend/socialfish/requirements.txt; \
    fi

# Copy supervisor configuration
COPY supervisord.conf /etc/supervisor/conf.d/

# Set permissions
RUN chmod -R 755 /app && \
    chown -R node:node /app

# Switch to non-root user
USER node

# Expose ports (BeEF, WebSocket, Dashboard, SocialFish)
EXPOSE 80 443 3000 3333 5000 8080

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:3000/health || exit 1

# Start supervisor
CMD ["/usr/bin/supervisord", "-c", "/etc/supervisor/conf.d/supervisord.conf"]