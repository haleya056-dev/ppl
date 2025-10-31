# Use Node 18 Alpine (smaller, more stable to pull)
FROM node:18-alpine

WORKDIR /app

# Copy package files first
COPY package.json package-lock.json* ./

# Install dependencies inside container
RUN npm install

# Copy the rest of the app
COPY . .

# Make data folder writable
RUN mkdir -p /app/data && chown -R node:node /app/data && chown -R node:node /app/ppicon.png

# Switch to non-root user
USER node

# Use environment variable for port
ENV PORT=4500
EXPOSE 4500

CMD ["node", "index.js"]
