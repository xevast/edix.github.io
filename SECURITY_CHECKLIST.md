# Security checklist

Status values: **Done**, **Pending**, **Blocked**. Done means implemented and verified, not merely planned.

| Control | Status | Notes |
| --- | --- | --- |
| No remote PDF upload in the editor | Done | PDF.js reads the selected file in the browser; no document API is called. |
| Basic extension, size, and leading signature checks | Done | `.pdf`, non-empty, at most 25 MiB, and `%PDF-` prefix. This does not establish that the document is safe or fully valid. |
| Surface PDF parse errors | Done | PDF.js load failures are shown in the editor and failed loading tasks are released. |
| Keep annotation state in memory | Done | Strokes are held in client state and embedded only in the downloaded output. |
| Malware scanning, PDF sanitization, and safe redaction | Pending | Client checks are not a substitute for server-side scanning or sanitization. No processing server exists. |
| Accounts, authentication, and authorization | Pending | No account endpoints exist. |
| Cloud storage, encryption, signed URLs, and backups | Pending | No remote document storage exists. |
| API abuse protections and audit logs | Pending | The Pages release has no API endpoints; future backend APIs need abuse controls and audit logs. |
| AI provider credentials and privacy controls | Pending | No AI service exists. |

PDF.js renders selected local files. The application does not claim that basic signature checking is equivalent to malware scanning or full document validation.
