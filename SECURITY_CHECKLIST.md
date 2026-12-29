# Security checklist

Status values: **Done**, **Pending**, **Blocked**. Done means implemented and verified, not merely planned.

| Control | Status | Notes |
| --- | --- | --- |
| No remote PDF upload in current preview | Done | The file is read in the browser and displayed through a local Blob URL. |
| Basic extension, size, and leading signature checks | Done | `.pdf`, non-empty, at most 25 MiB, and `%PDF-` prefix. This does not establish that a PDF is safe or fully valid. |
| Avoid HTML injection from filename | Done | The filename is rendered with `textContent`, not HTML parsing. |
| Release temporary preview URL | Done | Blob URL is revoked on close/replacement and before page unload. |
| Keep feature search data local | Done | Section catalog is static site data; no search service or network request is used. |
| Store only theme preference | Done | `localStorage` stores `edix-theme`, not document content. Storage errors do not prevent theme switching. |
| Malware scanning, PDF sanitization, and safe redaction | Pending | No server-side PDF processor exists. |
| Accounts, authentication, and authorization | Pending | No account endpoints exist. |
| Cloud storage, encryption, signed URLs, and backups | Pending | No remote document storage exists. |
| API abuse protections and audit logs | Pending | No backend API exists. |
| AI provider credentials and privacy controls | Pending | No AI service exists. |

The browser's built-in PDF viewer renders the selected local PDF. The current website does not claim that basic signature checking is equivalent to malware scanning.
