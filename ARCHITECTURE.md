# Architecture

## Current delivery

The live website is a static, browser-native site made from `index.html`, `styles.css`, and `script.js`. GitHub Pages serves these files directly from the repository root; no framework build, server, database, or installation is required.

| Layer | Technology | Reason |
| --- | --- | --- |
| Page structure | Semantic HTML5 | Directly served by browsers and GitHub Pages, with accessible landmarks and native FAQ disclosure widgets. |
| Presentation | CSS | Responsive layout, design tokens, light/dark theme variables, reduced-motion support, and no CSS build dependency. |
| Interactions | Vanilla JavaScript | Mobile menu, theme preference, drag/drop, PDF signature/size checks, and local preview without a framework runtime. |
| PDF preview | Browser PDF viewer + Blob URL | Allows preview without sending the selected file to a server. It is not PDF editing or full document validation. |
| Hosting | GitHub Pages, branch source `main` / root | Serves the committed static files directly; no deployment build is needed. |

## Runtime boundaries

```text
Browser
  ├── index.html + styles.css + script.js
  ├── Theme preference in localStorage
  └── User-selected PDF → signature check → temporary Blob URL → browser PDF viewer

GitHub Pages serves static assets only.
No upload API, account system, database, worker, or remote PDF processor is present.
```

The preview validates the `.pdf` extension, 25 MB size limit, and leading `%PDF-` signature. That is a basic file gate, not a guarantee that the document is safe or fully parseable. The browser's own PDF viewer handles rendering.

Any future editing, OCR, conversion, AI, authentication, and cloud feature must have a separately designed backend/security boundary and explicit tests. The full source requirements remain blocked because the referenced PDF was not supplied.
