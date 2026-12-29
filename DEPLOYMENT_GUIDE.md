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

The export is written to `out/`. For the GitHub Pages project URL, use `npm run publish:pages` to build with `NEXT_PUBLIC_BASE_PATH=/edix.github.io` and copy the export to the repository root.

## GitHub Pages

The repository already publishes the root of `main` to GitHub Pages. Run:

```bash
npm run publish:pages
```

This builds with the `/edix.github.io` base path, copies the static export to the repository root, and writes `.nojekyll` so Next.js assets under `_next/` are served. Commit and push the generated files to publish them at <https://xevast.github.io/edix.github.io/>.

The static website does not support server-side API routes, accounts, databases, Redis workers, or remote document storage. Those require a separately hosted Node.js backend.
