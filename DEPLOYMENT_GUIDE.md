# Deployment guide

## Run locally

From the repository root, run:

```bash
python3 -m http.server 8080
```

Visit `http://localhost:8080`. No install or build step is required.

## GitHub Pages

The repository is already configured to publish the root of `main`. Push changes to `main`, then open `https://xevast.github.io/edix.github.io/`.

The static website does not need secrets or environment variables. PDF preview is local to each visitor's browser; no server-side PDF editor or API is deployed.
