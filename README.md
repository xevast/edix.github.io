# EDIX PDF

Browser-based PDF website. The current source includes the public homepage and Phase 1 foundations: a Next.js website, versioned REST API entry point, PostgreSQL/Prisma schema, local PostgreSQL and Redis services, and project documentation. No native mobile application is part of this project. The full feature inventory remains blocked until `PDF_Editor_App_Complete_Features_List.pdf` is supplied.

## Requirements

- Node.js 26+
- npm 11+
- Docker Engine with Docker Compose

## Local setup

```bash
cp .env.example .env
docker compose up -d postgres redis
npm ci
npm run db:generate
npm run dev
```

Open `http://localhost:3000`. The liveness endpoint is `GET /api/v1/health`. It reports that the web process is running; it does not claim that PostgreSQL, Redis, or PDF processing is ready.

The database schema is a foundation only. Create and review a migration before using it with data:

```bash
npm run db:migrate
```

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local website |
| `npm run lint` | Run ESLint |
| `npm run build` | Create the production web build |
| `npm run db:generate` | Generate the Prisma client |
| `npm run db:migrate` | Apply development migrations |
| `npm run db:studio` | Open Prisma Studio |
| `docker compose up -d postgres redis` | Start local infrastructure |

Development credentials in `.env.example` are local-only. Replace them with managed secrets and configure TLS, backups, private storage, and network restrictions before deployment.

## Architecture and status

- [Architecture](ARCHITECTURE.md)
- [Feature tracker](FEATURE_TRACKER.md)
- [Development progress](DEVELOPMENT_PROGRESS.md)
- [API documentation](API_DOCUMENTATION.md)
- [Database schema](DATABASE_SCHEMA.md)
- [Security checklist](SECURITY_CHECKLIST.md)
- [Testing report](TESTING_REPORT.md)
- [Deployment guide](DEPLOYMENT_GUIDE.md)
- [Changelog](CHANGELOG.md)

No PDF editing, authentication, OCR, conversion, AI, payments, or collaboration feature is represented as implemented in this foundation.
