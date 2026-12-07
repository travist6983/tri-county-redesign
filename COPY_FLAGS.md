# COPY_FLAGS

Report only. Per your instruction ("don't change text anywhere from the original"), **no copy has been edited**, including the typos below. Items marked **DECISION NEEDED** are open questions for you.

## Decisions needed

| # | Item | Where | Current state in prototype |
|---|---|---|---|
| D1 | **Phone number.** Site shows `(586) 786-6234` (plain text, no `tel:` link). You also have `(586) 709-7491` for the owner. Which one should the site use? | /contact-us/ | Shows `Phone: (586) 786-6234` exactly as today, **not linked**. Once you confirm, it becomes a `tel:` link. |
| D2 | **Email.** Site uses `tricountyaquatics@gmail.com`. You also have `nicks@tricountyaquatics.com`. Change it? | /contact-us/ | Unchanged: `tricountyaquatics@gmail.com` with its `mailto:` link. |
| D3 | **"over 20 plus years"** reads as a double qualifier. Choose "over 20" or "20-plus"? | /about-us/ (and reused on /) | Unchanged. |
| D4 | **Industry organizations** are a single image (`Organizations.jpg`) with **empty alt text**. Please send the organization names so they become real text and alt text. I have not guessed them. | / | Image kept, alt left empty exactly as live. This is an accessibility failure (WCAG 1.1.1) until names are supplied. |
| D5 | **Copyright line.** No copyright line exists. Add "© [current year] Tri-County Aquatics™, Inc."? | footer | Not added. |
| D6 | **Spray / application photos.** The live site publishes four photos showing application equipment in use: `TCA-Banner-1.png` (homepage slider, boat spraying), and the Services portfolio images for Lake & Pond Management, Invasive Vegetation Control and Service Equipment. INDUSTRY_NOTES says not to depict chemical application or spray equipment. | / and /services/ | Omitted. The three portfolio cards use original line illustrations instead. Say the word and the client photos go back. |

## Typos (flagged, NOT fixed per your instruction)

| Text | Where | Suggested fix |
|---|---|---|
| "each clients specific needs" | /about-us/ (Pond & Lake Management blurb), reused on / | "each client's specific needs" |
| "Tri-County Aquatics, Inc is a long time member of the following industry organizations:" | / | "Tri-County Aquatics, Inc., is a long-time member..." |
| "over 20 plus years" | /about-us/ | see D3 |
| "located at:  56828 Mound Road" (double space) | /diy-products/ | single space; kept as-is |
| Media alt text "Flouting_Fountains_Services", "Equipment_Maintenace_Services" (and the image file name `Flouting-Fountains.jpg`) | /services/ portfolio images | "Floating", "Maintenance"; alt kept verbatim |
| "right-of-ways" | /about-us/ | Common usage is "rights-of-way". Low priority. |

## Theme leftovers (removed, as the brief instructs)

- "Select Page" (Divi mobile menu label). Removed. The mobile menu button now has an accessible name `aria-label="Menu"`; this is screen-reader text, not visible copy.
- "Designed by Elegant Themes | Powered by WordPress" footer credit. Removed.
- Twitter and Google+ footer icons pointed to `#`. Removed (no real URLs exist).
- Facebook footer icon pointed to `#`. Now points to the real page from the site's own metadata: https://www.facebook.com/Tri-County-Aquatics-Inc-121291851232349/
- RSS icon (`/feed/`) kept unchanged.
- Header search form (Divi, hidden icon). Not carried over; it had no visible entry point on the live site.

## Broken or missing on the live site

- **/services/ is broken.** The page HTML stops mid-tag right after `<div id="post-87" class="` (a server-side error while the Divi Portfolio module renders). Visitors see an empty white page under the header. The intended content was recovered from the WordPress REST API (`/wp-json/wp/v2/pages/166`): H1 "Services", a Divi Portfolio of the 8 "Services" category projects (featured image + title, linked to `/project/<slug>/`), and the shared "Ready To Get Started?" CTA. The prototype rebuilds exactly that. Worth fixing on the live site now, independent of this redesign.
- **Contact page image 404.** `/wp-content/uploads/2018/11/unnamed-1.png` returns an HTML 404 page. It sits right after the mailing-list sentence, so it was probably a mailing-list signup badge. Omitted.
- **Mailing list mismatch.** "Join our mailing list to receive treatment specials, promotions, and company updates." stays verbatim, but there is no mailing list signup anywhere on the page (see the broken image above). Needs a signup link or form, or the sentence should go.
- **"Brush Mowing Services"** portfolio item has no featured image. Original illustration used.

## Navigation and link mismatches (report only, labels and links kept)

| Nav label | Links to | About Us heading for same service |
|---|---|---|
| Lake & Pond Management | `?project=aquatic-vegetation-control` (redirects to `/project/lake-pond-management/`) | "Pond & Lake Management" |
| Brush Mowing Services | `?project=aquatic-mowing` | "Aquatic Vegetation Mowing" |
| Equipment Maintenance Services | `?project=equipment-sales` | "Fountain Maintenance Services" |
| Service Equipment | `?project=water-quality-testing` (slug says water quality testing) | "Service Equipment" |

Also:
- On /about-us/, the heading **"Fountain Maintenance Services" links to `?project=non-native-invasive-vegetation-control`** (the invasive vegetation page). Almost certainly wrong; kept as-is.
- The homepage "View Services" button links to `https://tricountyaquatics.com/?page_id=166` (non-www, raw page ID). In the prototype it routes to `/services/`; production should use `/services/`.
- Mixed `http://tricountyaquatics.com` / `https://www.` hosts in internal links and images.

## Content that exists only inside images

- Organization names (see D4).
- Homepage slider photos have no alt text (CSS backgrounds). In the prototype they are decorative (`alt=""`) because no caption exists to reuse.

## Claims and numbers worth checking

- Homepage meta description: "With over 20 years of industry experience". Contact meta: "Serving Michigan for over 22 years." About Us body: "over 20 plus years". Three different phrasings of tenure. Not promoted to visible homepage copy except where About Us text is reused verbatim.
- Services meta description promises "a clean and clear aquatic environment" and the homepage meta says "create the perfect pond". These are outcome claims; under INDUSTRY_NOTES you may want them softened. Kept as-is (meta only).
- DIY Products: "the best products and prices!" is a superlative claim. Kept.

## Possibly missing (not added; your call)

- No privacy policy or terms page exists, so the footer has no policy links. The contact form collects name and email, which usually calls for a privacy notice.
- No pesticide applicator license or business license **number** is shown alongside "licensed through the Michigan Department of Agriculture". Many states expect or customers look for it. Not added.
- No service area detail beyond "serving all of Michigan".

## Accessibility notes added (no visible copy changed)

- `aria-label="Menu"` on mobile menu button; `aria-label="Facebook"` / `aria-label="RSS"` on icon links; skip link text "Skip to content" (visually hidden until focused). Tell me if you want any of these worded differently.
