# Deployment guide

## Local development

Requirements: Node.js 22.13 or newer.

```bash
npm ci
npm run dev
```

Visit `http://localhost:3000`. To build the static site:

```bash
npm run build
```

The export is written to `out/`. For the GitHub Pages project URL, set `NEXT_PUBLIC_BASE_PATH=/edix.github.io` during the build; the deployment workflow does this automatically.

## GitHub Pages

`.github/workflows/pages.yml` builds and deploys `out/` on pushes to `main` and on manual workflow dispatch. The repository's Pages source must be set to **GitHub Actions**. The production URL is <https://xevast.github.io/edix.github.io/>.

The static website does not support server-side API routes, accounts, databases, Redis workers, or remote document storage. Those require a separately hosted Node.js backend.
