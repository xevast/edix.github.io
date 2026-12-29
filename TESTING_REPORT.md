# Testing report

## Checks for the current redesign

| Check | Result |
| --- | --- |
| Plain HTML/CSS/JavaScript with no build | Passed; no framework or build step is used. |
| JavaScript syntax (`node --check`) | Passed. |
| HTML parsing | Passed with Python `HTMLParser`. |
| Whitespace/error check (`git diff --check`) | Passed. |
| Local HTTP serving | Passed; page, CSS, JS, favicon, logo, and source PDF all returned HTTP 200. |
| Logo and source PDF included | Passed; both assets load and the logo images have nonzero dimensions. |
| Feature inventory counts | Passed; 41 section entries sum to 866 and match the page catalog. |
| Searchable feature catalog and level filter | Passed; “OCR” returns Scanning & OCR, Level 9 returns four sections, and reset restores all 41. |
| Local navigation links | Passed; no broken in-page anchors found. |
| Theme toggle | Passed; theme updates and the selected value is written to browser storage. |
| Mobile navigation and keyboard shortcut | Passed; menu opens/closes correctly and `/` focuses feature search. |
| Valid local PDF preview and close cleanup | Passed with the supplied requirements PDF; preview uses Blob URLs, then close restores the upload panel. |
| Invalid signature, wrong extension, empty file, and >25 MiB rejection | Passed with visible error messages. |
| PDF data network requests | Passed; no non-static network request was observed during preview. |
| Console errors | Passed; zero console errors. |
| Responsive viewport widths 360, 390, 768, 1024, 1440, 1920 | Passed; no horizontal overflow at any tested width. |
| Cross-browser and assistive-technology testing | Not run. |
| GitHub Pages build | Passed; Pages reports `built` for commit `e87883491a94f7b6334ab96b9c326a3ab9952c32`. |
| Direct public URL check | Blocked in this environment by DNS resolution (`Could not resolve host: xevast.github.io`); the Pages build itself succeeded. |

## Scope note

The current release is a static website with a limited local PDF preview. It is not a full editor or PDF processing service. Security, conversion, OCR, backend, AI, account, and collaboration tests cannot pass until those capabilities are implemented. The PDF preview checks only the file extension, size, and leading signature; this is not malware scanning or full PDF validation.
