#!/bin/bash
# Data backup automation script

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKUP_DIR="/backups/phishing-data"
DATE=$(date +%Y-%m-%d)

# Create backup directory if it doesn't exist
mkdir -p "$BACKUP_DIR"

# Backup credentials
echo "Backing up credentials..."
tar czf "$BACKUP_DIR/credentials-$DATE.tar.gz" "$PROJECT_DIR/data/credentials/"

# Backup sessions
echo "Backing up sessions..."
tar czf "$BACKUP_DIR/sessions-$DATE.tar.gz" "$PROJECT_DIR/data/sessions/"

# Backup surveillance data
echo "Backing up surveillance data..."
tar czf "$BACKUP_DIR/surveillance-$DATE.tar.gz" "$PROJECT_DIR/data/surveillance/"

# Backup victim profiles
echo "Backing up victim profiles..."
tar czf "$BACKUP_DIR/victims-$DATE.tar.gz" "$PROJECT_DIR/data/victims/"

# Clean old backups (keep last 7 days)
find "$BACKUP_DIR" -name "*.tar.gz" -mtime +7 -delete

echo "Backup complete!"