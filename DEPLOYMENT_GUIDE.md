# Deployment guide

## Run locally

From the repository root, run:

```bash
python3 -m http.server 8080
```

Visit `http://localhost:8080`. No package install or build step is required.

## GitHub Pages

The repository is configured to publish the root of `main`. Push changes to `main`, then open <https://xevast.github.io/edix.github.io/>.

Static site assets include `index.html`, `styles.css`, `script.js`, `favicon.svg`, `assets/edix.jpeg`, and the source requirements PDF in `docs/requirements/`. There are no deployment secrets or environment variables. PDF preview is local to each visitor's browser; no server-side PDF editor or API is deployed.
