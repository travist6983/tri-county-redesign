# QA

Run 2026-12-07 against the production build (`npm run build`, served by `vite preview` on :5181) using Playwright-driven Chromium 1255 and Lighthouse 12. Scripts are in `qa/`; raw outputs in `qa/lighthouse/`, `qa/content-check.json`, screenshots in `qa/shots/`, recordings in `qa/video/`.

## Lighthouse

| Page | Mode | Perf | A11y | Best pr. | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| Home | Mobile (throttled) | 98 | 100 | 100 | 100 | 2.0 s | 0.001 | 0 ms |
| Home | Desktop | 100 | 100 | 100 | 100 | 0.4 s | 0.001 | 0 ms |
| About Us | Mobile | 99 | 100 | 100 | 100 | 1.8 s | 0 | 0 ms |
| About Us | Desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 | 0 ms |
| Services | Mobile | 99 | 100 | 100 | 100 | 1.8 s | 0 | 0 ms |
| Services | Desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 | 0 ms |

Budget (LCP < 2.5 s mobile, CLS < 0.1): **met** on all pages tested.

Fixed during QA:
- Home desktop TBT was 410 ms: the y-to-length lookup used `getPointAtLength` on a page-long path ~2,500 times, three times per load. Replaced with analytic sampling of the generated cubic segments and a layout-signature guard so it only rebuilds when layout changes. TBT now 0 ms.
- Color contrast: active nav link `#2ea3f2` on white (2.74:1) now uses brand blue `#0c71c3`; pill buttons moved from royal `#3d72e7` (4.41:1) to brand indigo `#4161d4`. Both are existing site colors.
- `robots.txt` copied from the live site.

## Frame rate (scripted rAF scroll, top to bottom)

| Run | Frames | Avg fps | p95 frame | Frames > 20 ms |
|---|---|---|---|---|
| Home 1440, 40 s | 2401 | 60 | 16.7 ms | 0 |
| Home 390, 30 s | 1800 | 60 | 16.7 ms | 0 |
| About Us 1440, 10 s | 600 | 60 | 16.8 ms | 0 |

Measured on an Apple Silicon Mac in headless Chromium; no CPU throttling. The Chrome DevTools Performance panel was not opened interactively; the rAF frame-time trace above stands in for it.

## Content integrity (automated, `qa/content-check.mjs`)

Every string in `content.json`, every nav/dropdown label and link, the CTA, phone, fax, email, address, retail store details, form placeholders and all 7 dropdown options were checked against each built page.

| Page | Strings | Links | Result |
|---|---|---|---|
| / | 38 | 26 | PASS |
| /services/ | 25 | 25 | PASS |
| /about-us/ | 36 | 25 | PASS |
| /contact-us/ | 35 | 18 | PASS |
| /diy-products/ | 24 | 18 | PASS |

Also checked: exactly one H1 per page; "Select Page", "Designed by Elegant Themes", "Powered by WordPress" absent; every `<img>` has an `alt` attribute; the contact form has no `action` (posts nowhere, `TODO(endpoint)` in markup and `src/js/main.js`).

## Visual pass vs. storyboard

Screenshots in `qa/shots/` (`home-1440-*`, `home-390-*`, `rm-1440-*` for reduced motion, plus inner pages). 1024 px was spot-checked during development (header switches nav density at 1100, hamburger at 900).
- Drone docked on pad in hero, lifts off, follows the waterway, hovers at each of 8 service stops in About Us order, holds while the Aerial Surveys & Mapping stage pins and the grid draws, then flies the gutter beside the organizations card and lands on the pad in the CTA card. Matches STORYBOARD.
- Drone path never crosses the licensing card or any copy block.
- Water and vegetation do not change state anywhere.

## Reduced motion

Emulated `prefers-reduced-motion: reduce`: no Lenis, no pin, no fades (all content visible immediately), all CSS animations off, drone shown docked on the pad, waterway and survey grid drawn statically. Content check above was run in this mode.

## Keyboard and screen reader

- Tab order follows the visual order on desktop and mobile. Skip link is first and visible on focus.
- Services dropdown opens on keyboard focus (`:focus-within`); all 8 links reachable.
- Mobile menu button: `aria-expanded` toggles, Escape closes and returns focus.
- Form: every field has a programmatic label (visually hidden `<label>` with the original label text, placeholders kept).
- There is no age, consent or compliance gate on the site, so none to test.
- Not done: a manual pass with VoiceOver/NVDA. Recommended before launch.

## Remaining issues

1. **Open decisions** in COPY_FLAGS.md (phone, email, "over 20 plus years", organization names, copyright, held-back spray photos).
2. Organizations image has empty alt text (copied from live). Accessible only once the names are supplied.
3. Contact form has no endpoint (by design for the prototype).
4. The live `/services/` page is broken today, independent of this redesign.
5. Fonts: Nunito Sans is self-hosted with all its unicode-range subsets declared; browsers only download Latin, but the extra files ship in `dist/`.
6. `home-journey.gif` is 26 MB; use `home-journey.mp4` (7 MB) for sharing.
