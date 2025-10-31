# Stop old container (ignore errors)
try { docker stop pp-container } catch {}
try { docker rm pp-container } catch {}

# Ensure local data folder exists
if (-not (Test-Path "$PWD\data")) { New-Item -ItemType Directory -Path "$PWD\data" }

# Build Docker image
docker build -t pp-app .

# Run container with volume mapping for persistent JSON storage
docker run -d -p 4500:4500 -v ${PWD}\data:/app/data --name pp-container pp-app

# Tail logs
docker logs -f pp-container
