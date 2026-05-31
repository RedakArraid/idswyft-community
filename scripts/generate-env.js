import fs from 'fs';
import crypto from 'crypto';

function generateSecret(bytes = 32) {
  return crypto.randomBytes(bytes).toString('hex');
}

const db_password = generateSecret(16); // 32 hex chars
const jwt_secret = generateSecret(32); // 64 hex chars
const api_key_secret = generateSecret(32); // 64 hex chars
const encryption_key = generateSecret(32); // 64 hex chars
const service_token = generateSecret(32); // 64 hex chars
const watchtower_token = generateSecret(32); // 64 hex chars

const envContent = `# ─────────────────────────────────────────
# Idswyft Community Edition Configuration
# Generated automatically for testing inside Docker Compose
# ─────────────────────────────────────────

# Database
DB_NAME=idswyft
DB_USER=idswyft
DB_PASSWORD=\${db_password}

# Authentication secrets (auto-generated, keep private)
JWT_SECRET=\${jwt_secret}
API_KEY_SECRET=\${api_key_secret}
ENCRYPTION_KEY=\${encryption_key}
SERVICE_TOKEN=\${service_token}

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
WATCHTOWER_API_TOKEN=\${watchtower_token}
`;

fs.writeFileSync('.env', envContent, { mode: 0o600 });
console.log('Successfully generated .env with secure random secrets.');
