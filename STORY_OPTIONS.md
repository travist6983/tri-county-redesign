# STORY_OPTIONS

You asked for the build end to end, so I picked the recommended option (A) and built it. The other two are kept here for comparison. All citations are from `content.json`.

## A. Drone's-eye survey of one waterway (RECOMMENDED, built)

Your optional story hint, adapted.

**Object.** A small top-down survey drone in the brand's royal blue and white, flying over one continuous, top-down illustrated waterway that winds down the page.

**States, top to bottom.**
1. **Docked** on a launch pad at the water's edge in the hero (rotors still, shadow tight).
2. **Lift-off** on first scroll (scales up, shadow separates, rotors spin).
3. **Cruise** along the water between stops (banks toward its heading).
4. **Survey hover** at each stop: a soft camera ring pulses on the water below it. Eight stops, one per service, **in the order About Us lists them**: Pond & Lake Management, Aeration Systems, Floating Fountains, Aquatic Vegetation Mowing, Invasive Vegetation Control, Aerial Surveys & Mapping, Fountain Maintenance Services, Service Equipment.
5. **Mapping** (the signature moment, pinned): at the Aerial Surveys & Mapping stop the section pins, the camera ring becomes a square survey frame, a grid draws across it, and the water keeps scrolling beneath while the drone holds. Vegetation patches passing through the frame get dashed outlines, which is exactly what the copy says the drone does: "properly identifying target plant species".
6. **Landing** on a pad beside "Ready To Get Started?" / "Contact Us Today".

**Why it fits.** The site says "Using drone technology we are able to get a bird's eye view of treatment sites" (/about-us/, Aerial Surveys & Mapping). The settings along the waterway come from the About Us intro: "small backyard farm ponds, inland lakes, canals, marinas, wetlands & marshes". A survey is how a "specific management program" starts ("We develop specific management programs..."), so the drone works as a guide that looks at each service without claiming to perform it.

**Does the copy support a change in the water's condition? No.** Nothing on the site states a result of treatment: there are no before/after claims, no stated outcomes in visible copy (only the meta descriptions say "clean and clear" and "perfect pond", which I've flagged). So **the water never changes** in this build. Vegetation drawn at the first stop is still there at the end. The only thing that "reveals" as you scroll is the drone's dashed flight track, which is the survey path, not the water.

**Moment most likely to make people react.** The pinned mapping stop: drone holds, survey grid draws, the waterway slides under the frame and plant patches get outlined.

**Risks.**
- *Implying the drone does every service.* Mitigated: the drone only hovers and looks (camera ring); it never sprays, cuts or installs. Only the Aerial Surveys stop shows it actively mapping, which the copy supports.
- *Compliance.* No application, spray rigs, products, dosages or outcomes are drawn. The amphibious mower and utility vehicle are drawn without tanks or booms.
- *Mobile.* Solved with a narrow lane on the left edge; the drone shrinks and the pin is dropped.
- *Rendering cost.* SVG painted once; only the small drone layer moves (composited transform).

## B. One drop of water through the property (not built)

**Object.** A single water droplet that falls into a backyard farm pond in the hero and travels downstream through each setting the About Us intro names (pond, inland lake, canal, marina, wetland, right-of-way ditch line), touching each service along the way.

**Why it fits.** Covers the breadth of settings the copy lists; very simple shape, very good on mobile.

**Moment.** The droplet entering the aerator's bubble ring and riding up through the fountain spray.

**Risks.** A droplet "experiencing" treatment invites implied water-quality outcomes and safety claims (drinking water, swimmers), which INDUSTRY_NOTES forbids. Too playful for municipal buyers. Weak link to anything the company says it does.

## C. The logo swoosh as a service route (not built)

**Object.** The wave swoosh from the logo detaches in the hero and becomes a single line that draws down the page, bending into a small line icon for each service (aerator ring, fountain arc, mower track, survey frame) and ending as the underline of "Contact Us Today".

**Why it fits.** Uses the client's own brand mark; very cheap to render; zero compliance risk; trivially reduced-motion safe.

**Moment.** The line closing into the survey frame.

**Risks.** Abstract; reads as a "nice line animation" rather than a story about this company's work. The least memorable for stakeholders.

## Ranking

1. **A** (truthful, specific to this company, one strong signature moment).
2. **C** (safest, most abstract).
3. **B** (most compliance risk).

## How the journey scales down to inner pages (built)

- **Header flight line.** Under the header on every page, a thin wave line (echoing the logo swoosh) with a tiny drone that moves left to right as you scroll the page. It is the same drone and the same idea in one line.
- **Page header waterway.** Each inner page's gradient title band (the site's own header gradient) gets a short top-down stretch of the same waterway drawn along its bottom edge, with the drone docked.
- **Content** fades up once on first view; nothing is pinned or scrubbed.
- Reduced motion: flight line shows static position; no fades.

## How INDUSTRY_NOTES were applied

| Rule | Application |
|---|---|
| Licensing, insurance, certification statement verbatim and at least as prominent | Verbatim from About Us. On About Us it is now its own highlighted card instead of the middle of the text column. On the homepage it is a full stage of its own (it was not on the homepage before). The drone path never passes over it. |
| No chemical application, spray equipment, product names, dosages, or unstated results | None drawn. Four client photos that show spraying were held back (COPY_FLAGS D6). Mower and utility vehicle drawn without tanks, hoses or booms. |
| No guaranteed outcomes, before/after | The water and vegetation never change state. |
| No harm to fish, wildlife, pets, swimmers, drinking water, and no safety claims | No animals, people swimming, or water-quality indicators drawn. |
| No new permit, regulatory or safety language | None added. Gaps listed in COPY_FLAGS "Possibly missing". |
