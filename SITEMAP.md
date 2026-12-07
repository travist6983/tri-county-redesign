# SITEMAP

Crawled 2026-12-07 from https://www.tricountyaquatics.com/ (Yoast sitemap index + main nav + WP REST API).

## Platform

- **WordPress 5.9.21** (`<meta name="generator">`, `/wp-json/` link header, `x-redirect-by: WordPress`) on **Apache**.
- Theme: **Divi 4.4.1** by Elegant Themes. Pages are Divi Builder shortcode layouts; services are Divi `project` posts shown through the Divi Portfolio module.
- SEO plugin: Yoast (sitemaps, meta descriptions, JSON-LD).

**Delivery impact.** This repo is a static Vite prototype rendered from `content.json`. To port to production a developer can either (a) rebuild the five templates as a lightweight custom WordPress theme (or child theme) where `templates/*.mjs` become PHP template parts and `content.json` fields map to ACF fields / page content, and enqueue the built `dist/assets/*.js|css`; or (b) keep WordPress as a headless CMS and deploy this static build, pulling copy from `/wp-json/`. Option (a) keeps the client in their current editor and is the recommended path. The GSAP/Lenis bundle is framework-free and drops in as-is.

## In scope (built)

| Template | URL | Prototype route | Motion |
|---|---|---|---|
| Home (full journey) | https://www.tricountyaquatics.com/ | `/` | Full hero journey |
| Inner: card grid | https://www.tricountyaquatics.com/services/ | `/services/` | Lighter system |
| Inner: long-form | https://www.tricountyaquatics.com/about-us/ | `/about-us/` | Lighter system |
| Inner: contact + form | https://www.tricountyaquatics.com/contact-us/ | `/contact-us/` | Lighter system |
| Inner: retail | https://www.tricountyaquatics.com/diy-products/ | `/diy-products/` | Lighter system |

All four inner pages share one "inner page" shell (gradient page header + content + shared CTA band), so the lighter system is built once and reused. With only 5 pages, `content.json` plus per-page template functions is enough; no per-type generator beyond `scripts/render.mjs` is needed.

## Not built (linked to live URLs unchanged)

| Item | URL |
|---|---|
| Customer Portal | https://www.tricountyaquatics.com/customer-portal/ |
| Nav: Lake & Pond Management | https://www.tricountyaquatics.com/?project=aquatic-vegetation-control |
| Nav: Invasive Vegetation Control | https://www.tricountyaquatics.com/?project=non-native-invasive-vegetation-control |
| Nav: Aerial Surveys & Mapping | https://www.tricountyaquatics.com/?project=aerial-surveys-mapping |
| Nav: Brush Mowing Services | https://www.tricountyaquatics.com/?project=aquatic-mowing |
| Nav: Floating Fountains | https://www.tricountyaquatics.com/?project=floating-fountains |
| Nav: Aeration Systems | https://www.tricountyaquatics.com/?project=aeration-systems |
| Nav: Equipment Maintenance Services | https://www.tricountyaquatics.com/?project=equipment-sales |
| Nav: Service Equipment | https://www.tricountyaquatics.com/?project=water-quality-testing |

All 8 resolve (HTTP 200). Four redirect to `/project/<slug>/` permalinks.

## Out of scope (links unchanged)

- Jobber client hub: https://clienthub.getjobber.com/client_hubs/7bb911b2-6943-47d5-af56-3e0ab447a4f2/login/new (from Customer Portal)
- The Pond Shop: https://thepondshop.com/ (DIY Products "Shop Online Now", opens in new tab as today)
- Facebook: https://www.facebook.com/Tri-County-Aquatics-Inc-121291851232349/
- RSS: https://www.tricountyaquatics.com/feed/

## Also in the live sitemap (not in nav, not in scope)

- `/project/emergent-weeds-control/`, `/project/submersed-weed-control/`, `/project/algae-and-chara-control/`, `/project/floating-pond-weeds-control/` ("Weed Chart" category)
- `/project_category/services/`, `/project_category/weed-chart/`
- `page-sitemap.xml` and `post-sitemap.xml` are empty.

## Production routing map

The prototype uses local paths for in-scope pages. `content.json > nav[].live` and `pages.*.url` keep the live URL for each, so production routing is a 1:1 map:

| Prototype | Live |
|---|---|
| `/` | `https://www.tricountyaquatics.com/` |
| `/services/` | `https://www.tricountyaquatics.com/services/` |
| `/about-us/` | `https://www.tricountyaquatics.com/about-us/` |
| `/contact-us/` | `https://www.tricountyaquatics.com/contact-us/` |
| `/diy-products/` | `https://www.tricountyaquatics.com/diy-products/` |
