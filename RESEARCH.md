# RESEARCH

Recon run 2026-12-07 with Playwright-driven Chromium (scripts: `recon/crawl.mjs`, `recon/technique.mjs`). Screenshots: `recon/shots/` (client, 1440 and 390) and `recon/shots/technique/` (references, 5 scroll positions each).

## A. Client: what they do, for whom, and what buyers care about

**What they deliver.** Field service on water and wet land in Michigan: managing nuisance aquatic vegetation, algae and invasive plants; aeration systems and floating fountains (sales, service, installation, winter/summer maintenance, storage, repair); aquatic vegetation mowing with equipment that can reach soft ground; drone aerial surveys used to identify target plant species. Plus a retail store and affiliated online shop for DIY products, and a Jobber customer portal for quotes, invoices and scheduling.

**To whom.** Stated directly on About Us: "private landowners, land managers, local municipalities and state agencies". Settings: "small backyard farm ponds, inland lakes, canals, marinas, wetlands & marshes as well as road and trail right-of-ways", retention/detention ponds, ditch lines.

**What buyers care about most (ranked).**
1. **Trust and compliance.** This is regulated pest management on shared water. The licensing, insurance, bonding and state-certification statement is the strongest asset on the site and is currently buried mid-paragraph on About Us.
2. **Fit to their kind of water.** Every buyer has a different site (farm pond vs. municipal retention pond vs. marina). The copy repeatedly says "customized", "specific needs".
3. **Breadth.** One vendor for vegetation, aeration, fountains, mowing, surveys and equipment.
4. **Ease of acting.** Call or form. Today the phone is plain text and the form sits under a mailing-list line with no signup.

Not drivers: price (never mentioned), speed (never mentioned), novelty.

**Brand.** Logo is a cyan-to-blue wordmark with a water swoosh. Site palette is blue/aqua gradients on white and a deep navy CTA band (see `design-tokens.json`). Type is Nunito Sans (rounded, friendly, bold headings) with Open Sans in the Divi nav.

## B. Technique sites (HOW, never visuals)

### unitedcarriers.com (primary)
Stack observed: Webflow + GSAP chunk + Lenis + Three.js; 6 canvases, WebGL, 16 sticky elements, 28k px page.
1. **One subject, continuous route.** A single globe/route subject persists across the whole scroll; sections are "legs" of one journey. Implemented as a long scroll container with sticky stages; the subject's state is a function of overall scroll progress, not per-section animations.
2. **Smooth scroll (Lenis)** normalizes wheel input so scrubbed motion feels physical. We use Lenis for the same reason, disabled under reduced motion.
3. **Scroll-to-state mapping.** Copy blocks scroll normally while the subject changes state at section thresholds (labels light up, route segments activate). We map stage enter/leave to discrete drone states.
4. **Sticky stage + scrubbed timeline** for the headline moments ("Every leg of the journey"), text fixed while the subject moves behind.

### apple.com/iphone
Stack: native CSS `position: sticky` (13 sticky elements), no GSAP; scroll-linked JS on a few sections.
1. **Pinned, scrubbed sequence.** A section pins for extra scroll distance; within it one subject changes state while the headline stays put and readable. We use this exactly once, on the Aerial Surveys & Mapping stop.
2. **Copy is never animated out of legibility.** Text fades in once and stays. We follow this: copy only fades up on first entry, never scrubs away.
3. **Generous pacing.** One idea per viewport.

### drone.riotters.com
Stack: Lenis, 5 canvases (WebGL), 8 videos, 2 sticky.
1. **Spec callouts tied to the subject** (lines from subject to data) as it rotates. We borrow the idea of a thin survey frame/brackets around the subject at a stop.
2. **Tabbed, sticky category switcher** (Energy / Infrastructure / Industry) with scroll-driven switching.
3. **Video-scrubbed sequences** for product reveals. Not used (weight, and nothing truthful to film).

### cerebrium.ai
Stack: Astro + GSAP + Lenis + lottie_light; 889 SVG paths.
1. **SVG line work driven by scroll** (graphs and connectors draw on). We draw the survey grid with `stroke-dashoffset` under scroll.
2. **Astro islands**: static HTML with JS only where needed. We do the equivalent: static HTML rendered at build time, the journey script is a separate chunk loaded only on the homepage.
3. **Stacked text reveal** (a list where the active line is full contrast and others are dimmed). Not used, to keep copy fully legible.

## C. Aesthetic direction (mood only)

No separate aesthetic sites were given, so mood is taken from the technique sites where it fits, filtered through the tone target: **a credible, licensed, outdoor field-service company: calm, clear, grounded.**

Carry over:
- **Pacing (Apple).** One idea per screen, generous vertical whitespace, nothing competing with the sentence you are reading.
- **Type scale confidence (riotters, Apple).** Big, heavy display headings with quiet body text. Done with the client's own Nunito Sans at 800, not a new face.
- **Thin technical line work (cerebrium, riotters).** Hairline survey brackets and grid lines, used sparingly, only at the mapping stop, because the client really does aerial mapping.

Leave behind:
- Dark, neon, techy palettes (United Carriers, Cerebrium). This audience is landowners and municipal staff; the site stays light, outdoors, daylight.
- WebGL and video. No stage needs depth; SVG keeps it fast and honest.
- Mono "terminal" type and data-dashboard styling.

**Coexisting with brand tokens.** Palette is only the client's extracted colors (blues, aqua, teal, royal, navy) plus neutrals and tints of those colors. The illustration's water uses the site's own gradient stops; vegetation uses the site's teal `#29c4a9`; land is the site's mist `#f8fbfe` and white. Temperature stays cool-daylight, matching the site today.
