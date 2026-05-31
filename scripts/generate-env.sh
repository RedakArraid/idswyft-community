#!/bin/bash
set -euo pipefail

generate_secret() {
  if command -v openssl &>/dev/null; then
    openssl rand -hex 32
  else
    head -c 32 /dev/urandom | xxd -p 2>/dev/null || cat /dev/urandom | tr -dc 'a-f0-9' | head -c 64
  fi
}

db_password=$(generate_secret | head -c 32)
jwt_secret=$(generate_secret)
api_key_secret=$(generate_secret)
encryption_key=$(generate_secret)
service_token=$(generate_secret)
watchtower_token=$(generate_secret)

cat > .env <<EOF
# ─────────────────────────────────────────
# Idswyft Community Edition Configuration
# Generated automatically for testing inside Docker Compose
# ─────────────────────────────────────────

# Database
DB_NAME=idswyft
DB_USER=idswyft
DB_PASSWORD=${db_password}

# Authentication secrets (auto-generated, keep private)
JWT_SECRET=${jwt_secret}
API_KEY_SECRET=${api_key_secret}
ENCRYPTION_KEY=${encryption_key}
SERVICE_TOKEN=${service_token}

# Port to expose the frontend (default: 80)
# In HTTPS mode this is set to 127.0.0.1:8080 so only Caddy serves external traffic
IDSWYFT_PORT=8080

# Set to true to enable sandbox/mock verification mode
SANDBOX_MODE=true

# HTTPS / TLS (configured by install.sh — leave empty to disable)
ENABLE_HTTPS=false
DOMAIN=
CORS_ORIGINS=

# Auto-update (configured by install.sh)
ENABLE_AUTOUPDATE=false
WATCHTOWER_API_TOKEN=${watchtower_token}
EOF

chmod 600 .env
echo "Successfully generated .env with secure random secrets."
