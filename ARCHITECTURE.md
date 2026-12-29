# Architecture

## Current milestone

Phase 1 foundation for a browser-only PDF platform. The project is an empty-repository bootstrap; no editor or processing feature is claimed as implemented. The cited PDF feature source was not supplied, so its complete inventory remains blocked (see `FEATURE_TRACKER.md`).

## Decisions

| Area | Choice | Reason |
| --- | --- | --- |
| Website and REST API | Next.js App Router, React, TypeScript, Route Handlers | One deployable browser website with server-rendered public pages and typed, versioned HTTP endpoints reusable by future clients. A separate Express service is unnecessary until independent scaling or worker isolation is required. |
| Styling | Tailwind CSS | Consistent responsive utility styling without a second component framework. |
| Client state | Zustand (planned) | Small state store for editor and workspace state; add when those flows are implemented. |
| Input validation | Zod | Shared runtime validation for HTTP inputs and environment configuration. |
| Relational data | PostgreSQL + Prisma | Durable relational model, migration workflow, typed access, and constraints for users, documents, permissions, and history. |
| Cache and queues | Redis + BullMQ (planned) | Redis supports transient coordination and BullMQ supports retryable long-running processing outside request handlers. |
| PDF viewer and editing | PDF.js + pdf-lib; Konva.js (planned) | PDF.js is suited to browser rendering; pdf-lib covers document manipulation; a canvas layer supports interactive annotations. Advanced editing must be verified against requirements before choosing implementation details. |
| OCR and conversions | Tesseract, LibreOffice, ImageMagick, PDFium/MuPDF (planned) | Mature processing tools for OCR, office conversion, image operations, and PDF operations. They should run in isolated workers, not in the web request process. |
| Storage | Local development storage; private S3-compatible storage (planned) | Keeps local setup simple while allowing private object storage and expiring access URLs in production. |
| Infrastructure | Docker Compose for local PostgreSQL/Redis; GitHub Actions for checks | Reproducible local services and automated build/lint checks. |
| Observability | Sentry or equivalent (planned) | Error and performance telemetry after deployment requirements and privacy policy are established. |

The full runtime dependency set is intentionally staged: only packages needed by Phase 1 are installed. Browser PDF, AI, OCR, payment, and cloud-provider packages are not added before their features and security boundaries are designed.

## Website boundaries

```text
Browser
  └── Next.js public pages, dashboard, editor UI
       └── /api/v1 REST Route Handlers
            ├── PostgreSQL via Prisma
            ├── Redis/BullMQ (later, for queued work)
            └── Private object storage (later)

Isolated processing workers (planned)
  ├── PDF rendering/manipulation
  ├── OCR/conversion
  └── optional AI provider adapters
```

Never run untrusted PDF parsing or office conversion in a privileged web process. Future mobile clients may consume `/api/v1` without sharing frontend implementation.

## Phase 1 acceptance

- Next.js + TypeScript + Tailwind app installs, lints, and builds.
- PostgreSQL/Redis local services are documented and defined.
- Prisma schema includes the requested initial entity set and can generate a client.
- Health endpoint is versioned and accurately documented as liveness-only.
- Feature source gap and non-implemented features are explicit.
