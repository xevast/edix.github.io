# Testing report

## Static GitHub Pages milestone

| Check | Result |
| --- | --- |
| Clean dependency install (`npm ci`) | Passed; npm reported 0 vulnerabilities. npm also notes that the selected ESLint 9 release is deprecated. |
| Dependency audit (`npm audit`) | Passed; 0 vulnerabilities reported. |
| TypeScript (`npm run typecheck`) | Passed. |
| ESLint (`npm run lint`) | Passed after excluding generated GitHub Pages output from source linting. |
| Static production build | Passed with `NEXT_PUBLIC_BASE_PATH=/edix.github.io`; output includes the home page and `/editor/`. |
| Pages root publisher (`npm run publish:pages`) | Passed; generated home/editor files match the export, `.nojekyll` exists, and the Next.js asset directory is present at the repository root. |
| Base-path asset URLs | Passed; HTML references `/edix.github.io/` links, logo, favicon, CSS, JavaScript, and requirements PDF. |
| Local Pages-path HTTP smoke test | Passed; home, editor, favicon, logo, and requirements PDF returned HTTP 200 from a static file server mounted at `/edix.github.io/`. |
| Feature catalog | Passed; 41 sections/866 requirements render, OCR search returns one section, and Level 9 filter returns four. |
| Browser PDF loading | Passed with the supplied requirements PDF; PDF.js rendered 13 pages and page navigation updated the active page. |
| Annotation, undo, and export | Passed in the static build; undo removed a stroke and the exported PDF remained valid with 13 pages and embedded annotation streams. |
| Browser console | Passed; zero console errors during the static export test. |
| Responsive overflow | Passed at 360, 768, and 1440 px for the editor; 360 px for the home page. |
| Invalid PDF and size-boundary cases | Not yet verified in the Next.js editor. |
| Full viewport matrix, cross-browser, and assistive-technology testing | Not run. |
| Live GitHub Pages deployment | Pending; the generated root export still needs to be pushed and verified at the public URL. |

The source requirements document remains the master specification; no full feature section is marked complete. The dedicated GitHub advisory-database and coordinated security-validation tools were not available in this session.
