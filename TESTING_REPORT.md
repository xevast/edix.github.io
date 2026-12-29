# Testing report

## Static website checks

| Check | Result |
| --- | --- |
| Plain HTML/CSS/JS (no framework or build step) | Passed; `index.html`, `styles.css`, and `script.js` load directly |
| Local HTTP serving | Passed; Python HTTP server returned 200 for page, stylesheet, script, and favicon |
| HTML parsing / JavaScript syntax | Passed; Python `HTMLParser` and `node --check script.js` |
| Homepage render | Passed in browser; no page-script errors on normal load |
| Responsive widths 360, 390, 768, 1024, 1440, 1920 | Passed; no horizontal overflow |
| Theme toggle and persistence | Passed; theme updates and survives reload |
| Mobile navigation open/close | Passed; `aria-expanded` and visibility update, link closes menu |
| Valid local PDF preview | Passed with a generated one-page PDF; browser preview uses a Blob URL |
| Invalid signature, wrong extension, empty file, and >25 MB rejection | Passed; each shows its specific error message |
| Drag-and-drop preview | Passed with a valid PDF fixture |
| Close cleanup | Passed; preview and links clear and the temporary Blob URL is revoked |
| PDF data network requests | Passed; no upload/API request observed. The browser PDF viewer made only its local extension requests. |
| GitHub Pages build | Passed; the Pages API reports `built` for commit `8b1b068`. |
| Direct public URL check | Blocked in this environment by DNS resolution (`ERR_NAME_NOT_RESOLVED`); the Pages build itself succeeded. |
| Cross-browser and assistive-technology testing | Not run |

The cleanup test intentionally fetched a revoked Blob URL and produced the expected browser `ERR_FILE_NOT_FOUND` console entry; normal page loads produced no console errors. The full source feature inventory is blocked because the referenced PDF was not supplied. OCR, editing, conversion, authentication, cloud, AI, and payment tests are not applicable until those features exist.
