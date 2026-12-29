# API documentation

Base path: `/api/v1`. The API uses JSON for control-plane requests; future document content uploads should use bounded multipart or direct-to-private-storage flows rather than embedding large files in JSON.

## Implemented

### `GET /api/v1/health`

Liveness endpoint for the web process. It does not probe PostgreSQL, Redis, object storage, or processing workers.

Success (`200`):

```json
{
  "status": "ok",
  "service": "edix-pdf-web",
  "version": "0.1.0",
  "timestamp": "2026-01-01T00:00:00.000Z"
}
```

Response headers include `Cache-Control: no-store`.

## Planned API groups

Authentication, document management, processing jobs, projects/folders, sharing, annotations, account/billing, admin, and AI endpoints are not implemented. Define request/response schemas, auth requirements, rate limits, file-size constraints, and error codes before adding each group. Do not treat this list as a promise of completed functionality.

All document endpoints must verify ownership or explicit permissions server-side. Private document download links must be short-lived and scoped. Password-protected PDFs must require the user's password; unauthorized password bypass is out of scope.
