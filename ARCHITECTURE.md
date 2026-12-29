# Architecture

## Current delivery

The current release is a static website made from `index.html`, `styles.css`, and `script.js`. GitHub Pages serves the repository root; no framework build, application server, database, or installation is required.

| Layer | Technology | Reason |
| --- | --- | --- |
| Page structure | Semantic HTML5 | Direct browser and GitHub Pages support, with accessible landmarks and native disclosure controls. |
| Presentation | CSS | Responsive red/black identity, design tokens, theme variants, and reduced-motion support without a CSS build. |
| Interactions | Vanilla JavaScript | Theme, responsive navigation, searchable 41-section roadmap, keyboard shortcuts, and local preview without a framework runtime. |
| Logo | `assets/edix.jpeg` | User-supplied EDIX by XEVAST artwork, used in the header, hero, and footer. |
| PDF requirements | `docs/requirements/PDF_Editor_App_Complete_Features_List.pdf` | Source of truth for the 41 sections and 866 listed requirements. |
| PDF preview | Browser PDF viewer + Blob URL | Allows local preview without sending the selected file to an EDIX server. It is not PDF editing or full document validation. |
| Hosting | GitHub Pages, branch source `main` / root | Serves the committed static files directly. |

## Runtime boundaries

```text
Browser
  ├── index.html + styles.css + script.js
  ├── Theme preference in localStorage
  ├── In-memory section catalog for search/filter
  └── User-selected PDF → basic checks → temporary Blob URL → browser PDF viewer

GitHub Pages serves static assets only.
No upload API, account system, database, worker, remote PDF processor, AI provider, or payment service is present.
```

The preview checks the `.pdf` extension, maximum 25 MiB, non-empty file, and leading `%PDF-` signature. These checks do not prove that the document is safe or fully parseable. The browser's own PDF viewer handles rendering.

The selected user preference is the theme. PDF data is not persisted by this page. Future editing, OCR, conversion, AI, authentication, and cloud features need separately designed processing and security boundaries, requirements-based acceptance tests, and explicit status tracking before being offered as working tools.
