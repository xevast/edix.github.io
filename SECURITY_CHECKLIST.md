# Security checklist

Status values: **Done**, **Pending**, **Blocked**. Done means implemented and verified, not merely planned.

| Control | Status | Notes |
| --- | --- | --- |
| Keep credentials out of source control | Done | `.env*` is ignored; `.env.example` contains local-only values. |
| Bind development database/cache ports to loopback | Done | Compose maps ports to `127.0.0.1`. |
| Authentication, password hashing, refresh/session rotation | Pending | No authentication endpoints exist yet. |
| Authorization and admin role enforcement | Pending | Schema role exists; no protected operations exist yet. |
| Upload validation, limits, malware scanning | Pending | No upload route exists. |
| Private storage, encryption, signed URLs | Pending | Storage adapter not implemented. |
| Rate limiting, CSRF, XSS protections | Pending | Must be designed with auth and upload endpoints. |
| PDF password handling and permanent redaction | Pending | Processing not implemented; no bypass functionality is planned. |
| Isolate PDF/OCR/conversion workers and clean temporary files | Pending | Workers are not implemented. |
| Audit logging | Pending | Schema exists; event writing and access controls are not implemented. |
| Dependency advisory review | Done | `npm audit --audit-level=high` reported 0 vulnerabilities. External advisory validation integration is unavailable in this session. |

Do not mark a pending control done based only on a schema or interface. Review every control before production deployment.
