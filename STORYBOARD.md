# STORYBOARD

Scroll ranges are for a 1440x900 desktop viewport. "vh" = viewport heights from the top of the page. The drone is mapped to scroll by keyframes: when a stage's stop point sits at 45% of the viewport, the drone is exactly on that stop; between stops it interpolates along the SVG path (MotionPath progress from a y-to-length lookup).

## Homepage

| # | Section (content.json) | Scroll range | Drone | Text shown | Technique | Reduced motion | Mobile (390) |
|---|---|---|---|---|---|---|---|
| 0 | `pages.home.h1`, `secondaryCta`, header CTA | 0 to 1 vh | **Docked** on the launch pad at the pond edge (right). Lifts off as scroll begins. | H1, "View Services", "Contact Us Today" (header and hero) | Static HTML hero; drone scale/shadow scrubbed on first 15% vh | Drone docked, static | Pad at the top of the left lane; H1 full width above |
| 1 | `reused.aboutIntro` | 1 to 2 vh | Cruise to stop 1 (left bank), survey ring | About Us intro paragraph | Path follow (MotionPath + LUT), copy fade-up once | Static art, copy visible | Lane at left edge, copy indented |
| 2 | `reused.license` | 2 to 3 vh | Cruise past on the **opposite** side; never over the card | Licensing statement, in a highlighted card | Same | Same | Card full width right of lane |
| 3 | `reused.servicesHeading` | 3 to 3.6 vh | Cruise | "Tri-County Aquatics™ services include, but are not limited to:" | Same | Same | Same |
| 4 | services[0] Pond & Lake Management | ~1 vh | Survey hover over lily pads / cattails | Heading (link) + blurb | Stop state class swap | Static | Feature scaled 0.5 on lane |
| 5 | services[1] Aeration Systems | ~1 vh | Hover over aerator boil rings | Heading + blurb | Rings loop (CSS, only while in view) | Rings static | Same |
| 6 | services[2] Floating Fountains | ~1 vh | Hover beside fountain spray | Heading + blurb + client fountain photo (TCA-Banner-3) | Spray rings loop | Static | Photo below text |
| 7 | services[3] Aquatic Vegetation Mowing | ~1 vh | Hover over marsh edge; tracked mower on bank with dashed access track | Heading + blurb + client mower photo (TCA-Banner-2) | Static feature | Static | Photo below text |
| 8 | services[4] Invasive Vegetation Control | ~1 vh | Hover; reed stand on bank | Heading + blurb | Static | Static | Same |
| 9 | services[5] **Aerial Surveys & Mapping** | **pinned for 1.2 vh** | **Mapping**: ring becomes square frame, grid draws, water slides under, plant patches outlined | Heading + blurb (fixed, readable throughout the pin) | ScrollTrigger pin + scrubbed timeline (grid `stroke-dashoffset`, frame scale) | No pin; frame and grid drawn statically | No pin; frame static |
| 10 | services[6] Fountain Maintenance Services | ~1 vh | Hover; fountain with cable to shore control panel | Heading + blurb | Static | Static | Same |
| 11 | services[7] Service Equipment | ~1 vh | Hover; tracked utility vehicle on the bank | Heading + blurb | Static | Static | Same |
| 12 | `organizations` | ~0.8 vh | Cruise | "Tri-County Aquatics, Inc is a long time member..." + logos image | Fade-up | Static | Image scales to full column width |
| 13 | `cta` | last vh | **Landing** on pad beside the CTA; rotors stop | "Ready To Get Started?" + "Contact Us Today" | Final keyframe | Drone shown landed | Pad at lane end |

**Hard numbers.** The only number in the reused copy is "over 20 plus years" (and it's flagged). It is not turned into a counter: a counting animation would change how the copy presents it.

**PRIMARY_CTA in first viewport.** "Contact Us Today" is in the sticky header on every page and in the homepage hero.

## Inner page template (Services, About Us, Contact Us, DIY Products)

- **Motion system:** header flight line (tiny drone along a wave, progress = page scroll); page header gradient band with a short waterway strip and docked drone along the bottom edge; content blocks fade up once on entry.
- **Static:** all copy, cards, the form, the licensing card, the CTA band.
- **Services:** 8-card portfolio grid (image or original illustration + title link); cards lift on hover/focus.
- **About Us:** intro + photo; licensing statement in its own highlighted card; 8 services in a 2-column list; CTA.
- **Contact Us:** company block and form side by side (stacked on mobile). Form keeps Name, Email Address, Message, "How Did You Hear About Us?" (7 options), "Send Message". No action; `TODO(endpoint)` comment in markup and JS.
- **DIY Products:** lead, "OR", retail store block, "Shop Online Now" (new tab, as live). CTA.
- **Reduced motion:** flight line drone static at current scroll; no fades; no smooth scroll.
- **Mobile:** single column; header collapses to logo + CTA + menu button; flight line stays.

## Reused copy on the homepage (verbatim)

Everything below appears on the homepage but came from another page. Nothing was reworded; typos are kept (see COPY_FLAGS.md).

| What | Text | Source |
|---|---|---|
| About Us intro paragraph | Tri-County Aquatics is a full service pond, lake and land management company, serving all of Michigan. Specializing in superior pest management programs for our client’s needs. We develop specific management programs to control nuisance aquatic vegetation, weeds and algae, non-native invasive weeds as well as terrestrial vegetation that is found in a variety of settings. Maintaining properties from small backyard farm ponds, inland lakes, canals, marinas, wetlands & marshes as well as road and trail right-of-ways. Tri-County Aquatics’ goal is to create an effective management program designed to your specific needs. | https://www.tricountyaquatics.com/about-us/ |
| Licensing, insurance and certification statement | We are licensed through the Michigan Department of Agriculture and fully insured and bonded. All of our employees are certified through the state of Michigan and have many years of experience in the pest management industry. With over 20 plus years of industry experience we have the knowledge, expertise, and proven solutions to obtain your management goals. | https://www.tricountyaquatics.com/about-us/ |
| Services heading | Tri-County Aquatics™ services include, but are not limited to: | https://www.tricountyaquatics.com/about-us/ |
| Service heading (links to https://tricountyaquatics.com/?project=aquatic-vegetation-control) | Pond & Lake Management | https://www.tricountyaquatics.com/about-us/ |
| Service blurb | Tri-County Aquatics offers multiple management options, individually customized to each clients specific needs pertaining to the control of nuisance aquatic vegetation in lakes, farm ponds, retention/detention ponds, canals, marinas and many other waterways. | https://www.tricountyaquatics.com/about-us/ |
| Service heading (links to https://tricountyaquatics.com/?project=aeration-systems) | Aeration Systems (sales, service, and installations) | https://www.tricountyaquatics.com/about-us/ |
| Service blurb | Tri-County Aquatics has been selling, installing, servicing and using water aeration as a management tool for many years. | https://www.tricountyaquatics.com/about-us/ |
| Service heading (links to https://tricountyaquatics.com/?project=floating-fountains) | Floating Fountains (sales, service, and installations) | https://www.tricountyaquatics.com/about-us/ |
| Service blurb | Floating fountains are a great addition to any waterway. They are aesthetically appealing and are a great source of water aeration. | https://www.tricountyaquatics.com/about-us/ |
| Service heading (links to https://tricountyaquatics.com/?project=aquatic-mowing) | Aquatic Vegetation Mowing | https://www.tricountyaquatics.com/about-us/ |
| Service blurb | We have the ability to access wet or soft soil areas, such as ditch lines, retention & detention ponds and wetland or marsh areas, with little ground disruption to control excessive vegetation. | https://www.tricountyaquatics.com/about-us/ |
| Service heading (links to https://tricountyaquatics.com/?project=non-native-invasive-vegetation-control) | Invasive Vegetation Control | https://www.tricountyaquatics.com/about-us/ |
| Service blurb | Tri-County Aquatics is on the forefront of successful integration of effective vegetation management programs. We consistently work directly with entities that range from private landowners, land managers, local municipalities and state agencies to control invasive vegetation. | https://www.tricountyaquatics.com/about-us/ |
| Service heading (links to https://tricountyaquatics.com/?project=aerial-surveys-mapping) | Aerial Surveys & Mapping | https://www.tricountyaquatics.com/about-us/ |
| Service blurb | Using drone technology we are able to get a bird’s eye view of treatment sites. This aids in properly identifying target plant species, which creates an accurate assessment for the proper control of nuisance vegetation. | https://www.tricountyaquatics.com/about-us/ |
| Service heading (links to https://tricountyaquatics.com/?project=non-native-invasive-vegetation-control) | Fountain Maintenance Services | https://www.tricountyaquatics.com/about-us/ |
| Service blurb | Tri-County Aquatics not only offers waterway management solutions, but also a wide range of equipment management services. This includes sales, installation, removal, summer and winter maintenance programs, cleaning, storage and full service repairs. | https://www.tricountyaquatics.com/about-us/ |
| Service heading (links to https://tricountyaquatics.com/?project=water-quality-testing) | Service Equipment | https://www.tricountyaquatics.com/about-us/ |
| Service blurb | Tri-County Aquatics continually makes investments in top of the line equipment, training and education. This enables us to consistently offer the most effective and efficient management programs to our customers. | https://www.tricountyaquatics.com/about-us/ |

Homepage photos reused from the live homepage slider: `TCA-Banner-3.png` (fountain) and `TCA-Banner-2.png` (amphibious mower), source https://www.tricountyaquatics.com/wp-content/uploads/2019/03/. `TCA-Banner-1.png` (spray boat) is held back (COPY_FLAGS D6).

## Stop detail (added after first review)

- **Drone camera panel** under each service's copy: a framed "live view" (corner brackets, crosshair, status icons, one-time scan sweep, wipe-in on entry). Pond & Lake Management, Aeration, Invasive Vegetation, Fountain Maintenance and Service Equipment get original animated aerial scenes (`templates/scenes.mjs`); Floating Fountains and Aquatic Vegetation Mowing use the client photos in the same frame. Mapping keeps its pinned survey frame. Loops run only while the stage is on screen; SMIL is paused off screen and under reduced motion.
- **About intro:** six aerial tiles for the settings the copy names (farm pond, inland lake, canal, marina, wetland/marsh, road right-of-way), staggered in. Decorative, no labels.
- **Licensing card:** shield-and-check seal that draws in on entry.
- **Waterway:** shade trees along the banks at each stop; downwash ripples on the water under the drone while it surveys.
- No copy added or changed.
