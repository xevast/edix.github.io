# Security checklist

Status values: **Done**, **Pending**, **Blocked**. Done means implemented and verified, not merely planned.

| Control | Status | Notes |
| --- | --- | --- |
| No remote PDF upload in current preview | Done | File is read in the browser and displayed through a local Blob URL. |
| Validate file extension, size, and leading signature | Done | `.pdf`, non-empty, at most 25 MB, and `%PDF-` prefix are checked. This does not prove a PDF is safe or fully valid. |
| Avoid HTML injection from filename | Done | Filenames are rendered with `textContent`, not `innerHTML`. |
| Release temporary preview URL | Done | Blob URL is revoked on close/replacement and before page unload. |
| Store only theme preference | Done | `localStorage` contains `edix-theme`, not document content. Storage errors do not prevent theme switching. |
| Malware scanning, PDF sanitization, and safe redaction | Pending | No server-side PDF processor exists. |
| Accounts, authentication, and authorization | Pending | No account endpoints exist. |
| Cloud storage, encryption, signed URLs, and backups | Pending | No remote document storage exists. |
| API abuse protections and audit logs | Pending | No backend API exists. |

The browser's built-in PDF viewer remains responsible for rendering an untrusted local PDF. The current page does not claim that previewing a PDF is equivalent to malware scanning.
