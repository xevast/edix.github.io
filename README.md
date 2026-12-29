# EDIX PDF

Plain HTML, CSS, and JavaScript website. No Node.js, build step, framework, or database is required to run the public site.

## Run locally

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`. You can also open `index.html` directly, but a local HTTP server behaves more like the live website.

## What works now

- Responsive public website with mobile navigation and light/dark theme toggle.
- Local PDF preview: choose or drop a PDF (up to 25 MB). The page checks its extension and `%PDF-` signature, then previews it with the browser's built-in PDF viewer.
- The PDF is never sent to a server. Closing the preview releases its temporary object URL.

This is a PDF preview, not a PDF editor. Other tool cards are clearly marked as planned or in development.

## Live on GitHub Pages

GitHub Pages is already configured to publish the repository root from `main`. Push changes to `main`; the live site is `https://xevast.github.io/edix.github.io/`.

## Project status

See [development progress](DEVELOPMENT_PROGRESS.md), [feature tracker](FEATURE_TRACKER.md), [security checklist](SECURITY_CHECKLIST.md), and [testing report](TESTING_REPORT.md). The referenced `PDF_Editor_App_Complete_Features_List.pdf` has not been supplied, so its complete 41-section/866+ feature inventory remains blocked.
