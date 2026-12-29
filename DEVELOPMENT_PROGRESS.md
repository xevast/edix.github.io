# Development progress

## Phase 1 — Static website foundation

**Status: Complete.** The project uses only HTML, CSS, and vanilla JavaScript; GitHub Pages publishes the repository root from `main`.

- [x] Root `index.html` entry point
- [x] Responsive `styles.css` design
- [x] `script.js` mobile navigation, theme toggle, and local PDF preview
- [x] No server, package installation, or database required

## Current phase: Browser website and local PDF preview

**Status: In progress.** The homepage includes the tool roadmap, private local preview, privacy notes, planned pricing, and FAQ. The preview is not an editor and sends no file to a server.

- [x] Static pages, styles, and script are repository-root assets for GitHub Pages
- [x] PDF extension, 25 MB size, and leading signature checks
- [x] Complete local preview, error-state, theme, navigation, and responsive tests
- [x] Confirm GitHub Pages is configured for the `main` branch root
- [x] Confirm GitHub Pages reports a successful build for the current commit
- [ ] Build public tool pages as their real functionality becomes available

The original PDF's 41 sections/866+ features are **Blocked** until the source PDF is provided; see `FEATURE_TRACKER.md`.
