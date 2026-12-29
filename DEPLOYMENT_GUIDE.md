# Deployment guide

## Local development

1. Install Node.js 26+, npm 11+, and Docker Compose.
2. Copy `.env.example` to `.env`; keep the example credentials local-only.
3. Run `docker compose up -d postgres redis`.
4. Run `npm ci`, `npm run db:generate`, and `npm run dev`.
5. Open `http://localhost:3000` and check `GET /api/v1/health`.

## Production is not configured

Before deploying, choose a hosting platform and managed PostgreSQL/Redis, configure TLS and secret management, generate/review/apply database migrations, configure private object storage and backups, and add worker isolation, monitoring, rate limits, logging retention, and recovery procedures. Do not deploy the Compose development credentials or expose its services publicly.
