# EDIX by XEVAST

EDIX is a browser-based PDF workspace published as a static GitHub Pages website. It is built with Next.js, React, TypeScript, Tailwind CSS, PDF.js, pdf-lib, and Zustand. PDF viewing, drawing, and export run in the browser; this release does not upload documents or include accounts, cloud storage, OCR, conversion services, or a database.

## Run locally

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. `npm run build` creates the static website in `out/`. `npm run typecheck` and `npm run lint` check the source.

## Available now

- Responsive EDIX home page and dedicated `/editor` workspace.
- Local PDF.js rendering with page navigation and zoom.
- Freehand page annotations and undo; export creates a new PDF copy with annotations embedded.
- Client-side checks for the `.pdf` extension, non-empty file, `%PDF-` signature, and a 25 MiB maximum.
- Searchable, level-filtered directory of all 41 requirement sections, with links to the source PDF.
- `npm run publish:pages` builds with the project base path and copies the static export to the Pages root.
- Source requirements document and section-level status tracker.

The editor is an early milestone, not a complete PDF editor. It does not implement text editing, page rearrangement, forms, OCR, conversion, accounts, remote storage, AI, collaboration, or billing. Basic PDF signature checks are not malware scanning or full validation.

## Requirements and delivery status

The supplied PDF is preserved at [`docs/requirements/PDF_Editor_App_Complete_Features_List.pdf`](docs/requirements/PDF_Editor_App_Complete_Features_List.pdf). It contains 41 sections and 866 requirements. [`FEATURE_TRACKER.md`](FEATURE_TRACKER.md) records progress at section level; a catalog entry is not proof of implementation.

The repository is configured to publish `main` from the root. Run `npm run publish:pages`, then commit and push to publish the export. Server-dependent features such as accounts, database storage, OCR services, and authenticated APIs require a separate Node.js backend and are not part of this static release.
<!-- Trigger Pages rebuild -->
