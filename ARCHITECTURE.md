# Architecture

## Current application

The application is a Next.js App Router project exported as static files for GitHub Pages. PDF processing runs in the browser.

| Layer | Technology | Current responsibility |
| --- | --- | --- |
| Web application | Next.js 16 App Router | Static home page and editor route. |
| UI | React 19, TypeScript, Tailwind CSS 4, custom CSS | Responsive pages and accessible editor controls. |
| Editor state | Zustand | Current document metadata, page, zoom, and in-memory annotations. |
| PDF viewer | PDF.js | Parse and render locally selected PDF pages. |
| PDF output | pdf-lib | Embed freehand strokes into a new local PDF copy. |
| Icons | Lucide React | Interface controls and feature illustrations. |
| Source requirements | Supplied PDF in `docs/requirements/` | Source of truth for 41 sections and 866 requirements. |
| Hosting | GitHub Pages | `main` root publishing serves the static export at `/edix.github.io/`. |

## Current data flow

```text
Browser
  ├── Next.js routes: / and /editor
  ├── Local PDF file → PDF.js → rendered page canvas
  ├── Freehand annotations → in-memory Zustand state
  └── Original PDF + annotations → pdf-lib → downloaded PDF copy

Local publish script
  └── Next.js static export copied into the repository root
       └── GitHub Pages publishes `main` root
```

PDF bytes are read into browser memory only. The client checks file extension, size, and leading signature before PDF.js parses the file. Those checks do not prove that a document is safe or fully valid. The app does not persist PDFs or annotations.

## Planned backend work

PostgreSQL/Prisma, Redis/BullMQ, user authentication, private object storage, server-side conversion/OCR, AI integrations, collaboration, and billing are not connected in this milestone. They require a separate Node.js backend, data models, authorization boundaries, secrets management, service-specific security controls, migrations, and acceptance tests.
