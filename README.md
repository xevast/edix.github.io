# EDIX by XEVAST

EDIX is a browser-based PDF website built with plain HTML, CSS, and JavaScript. It is published as a static GitHub Pages site; it is not a native mobile app and has no framework build step.

## Run locally

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`. No package install, build, database, or backend is required.

## What works in this release

- Responsive EDIX website using the supplied red/black logo.
- Light/dark theme and mobile navigation.
- Searchable directory of all 41 sections in the supplied requirements document, with section counts and source-page links.
- Local PDF preview: choose or drop a PDF up to 25 MiB. The page checks the `.pdf` extension, non-empty size, and `%PDF-` prefix, then opens a temporary Blob URL in the browser's built-in PDF viewer.
- Keyboard shortcuts: `/` focuses feature search; Ctrl/Cmd+O opens the PDF picker; Escape closes the mobile menu.

The preview is not a PDF editor, malware scanner, or full PDF validator. Editing, conversion, OCR, accounts, cloud storage, AI, and other listed capabilities are roadmap work, not active tools.

## Requirements source and progress

The source PDF is included at [`docs/requirements/PDF_Editor_App_Complete_Features_List.pdf`](docs/requirements/PDF_Editor_App_Complete_Features_List.pdf). The feature list contains 41 sections and 866 requirements. See [`FEATURE_TRACKER.md`](FEATURE_TRACKER.md) for section counts, status, and current scope.

## Live website

GitHub Pages publishes the repository root from `main`: <https://xevast.github.io/edix.github.io/>.

See [`DEPLOYMENT_GUIDE.md`](DEPLOYMENT_GUIDE.md), [`ARCHITECTURE.md`](ARCHITECTURE.md), [`SECURITY_CHECKLIST.md`](SECURITY_CHECKLIST.md), and [`TESTING_REPORT.md`](TESTING_REPORT.md) for deployment boundaries and verification status.
