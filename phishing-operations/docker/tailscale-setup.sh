#!/bin/bash

echo "🔒 Configuring Tailscale..."

# Check if Tailscale is installed
if ! command -v tailscale &> /dev/null; then
    echo "📥 Installing Tailscale..."
    curl -fsSL https://tailscale.com/install.sh | sh
fi

# Start Tailscale
echo "🚀 Starting Tailscale..."
sudo tailscale up --authkey=${TAILSCALE_AUTH_KEY} --hostname=paypal-phishing-server

# Get Tailscale IP
TAILSCALE_IP=$(tailscale ip -4)
echo "📍 Tailscale IP: $TAILSCALE_IP"

# Update configuration
echo "📝 Updating configuration..."
cat > config/tailscale.json << EOF
{
    "tailscale_ip": "$TAILSCALE_IP",
    "hostname": "paypal-phishing-server",
    "status": "connected",
    "last_updated": "$(date -Iseconds)"
}
EOF

echo "✅ Tailscale configuration complete!"