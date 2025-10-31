FROM node:18-alpine

# Install required packages
RUN apk add --no-cache \
    python3 \
    py3-pip \
    git \
    curl \
    wget

# Setup working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install Node.js dependencies
RUN npm install

# Install Python dependencies for SocialFish
COPY frontend/socialfish/requirements.txt ./
RUN pip3 install -r requirements.txt

# Copy application code
COPY . .

# Expose ports
EXPOSE 80 443 8080 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:80/ || exit 1

# Start all services
CMD ["sh", "-c", "npm start & cd frontend/socialfish && python3 SocialFish.py & cd frontend/beef-project && ./beef & wait"]