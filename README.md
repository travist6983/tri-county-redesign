# Tri-County Aquatics: scroll-driven redesign prototype

Static Vite build of 5 pages rendered from `content.json` (copy extracted verbatim from the live site).

```bash
npm install
npm run dev       # http://localhost:5180  (re-renders HTML when content.json or templates/ change)
npm run build     # -> dist/
npm run preview   # http://localhost:5181  serves dist/
npm run content   # re-extract content.json from recon/ crawl data
```

- `templates/` page templates, shared partials, original SVG art
- `src/js/home.js` homepage journey (GSAP ScrollTrigger + MotionPathPlugin, Lenis)
- `src/js/main.js` shared: smooth scroll, nav, header flight line, reveals, form TODO
- `recon/` crawl scripts, raw HTML, screenshots of the live and reference sites
- `qa/` QA scripts, screenshots, Lighthouse JSON, recordings

Docs: SITEMAP.md, COPY_FLAGS.md, RESEARCH.md, STORY_OPTIONS.md, STORYBOARD.md, QA.md, design-tokens.json.

## Live demo (GitHub Pages)

https://travist6983.github.io/tri-county-redesign/ (served from the `gh-pages` branch, marked noindex).

To redeploy: `npm run build:pages`, then push the contents of `dist/` to the `gh-pages` branch.
