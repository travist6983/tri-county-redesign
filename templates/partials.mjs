import { icons, drone, pad } from './art.mjs';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// External links open the way they do today; only the DIY shop link used target=_blank live.
const isExternal = (h) => /^https?:/.test(h);

export function head(c, page, { entry }) {
  const m = page.meta;
  const og = Object.entries(m.og || {}).map(([k, v]) => `<meta property="${esc(k)}" content="${esc(v)}">`).join('\n  ');
  return `<!DOCTYPE html>
<html lang="en-US">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(m.title)}</title>
  <meta name="description" content="${esc(m.description)}">
  <link rel="canonical" href="${esc(page.url)}">
  ${og}
  <link rel="icon" href="/assets/cropped-favicon-1-32x32.jpg" sizes="32x32">
  <link rel="apple-touch-icon" href="/assets/cropped-favicon-1-180x180.jpg">
  <meta name="theme-color" content="#0c71c3">
  <script type="module" src="${entry}"></script>
</head>`;
}

export function header(c, current) {
  const items = c.nav.map((n) => {
    const active = n.href === current ? ' aria-current="page"' : '';
    if (!n.children) return `<li><a href="${esc(n.href)}"${active}>${esc(n.label)}</a></li>`;
    return `<li class="has-sub">
          <a href="${esc(n.href)}"${active}>${esc(n.label)}<span class="chev">${icons.chevron}</span></a>
          <ul class="sub">
            ${n.children.map((ch) => `<li><a href="${esc(ch.href || ch.live)}">${esc(ch.label)}</a></li>`).join('\n            ')}
          </ul>
        </li>`;
  }).join('\n        ');
  return `
<a class="skip" href="#main">Skip to content</a>
<header class="site-header" data-header>
  <div class="site-header__inner">
    <a class="brand" href="/"><img src="${c.site.logo.src}" alt="${esc(c.site.logo.alt)}" width="${c.site.logo.width}" height="${c.site.logo.height}"></a>
    <nav class="nav" aria-label="Main" data-nav>
      <ul class="nav__list" id="nav-list">
        ${items}
      </ul>
    </nav>
    <a class="btn btn--primary btn--sm" href="${esc(c.cta.href)}">${esc(c.cta.label)}</a>
    <button class="nav-toggle" type="button" aria-label="Menu" aria-expanded="false" aria-controls="nav-list" data-nav-toggle>${icons.menu}</button>
    <div class="flightline" aria-hidden="true">
      <span class="flightline__track"></span><span class="flightline__fill" data-flight-fill></span>
      <div class="flightline__drone" data-flight-drone>${drone()}</div>
    </div>
  </div>
</header>`;
}

export function ctaBand(c, { landing = false } = {}) {
  return `
<section class="cta-band" aria-labelledby="cta-h">
  <div class="cta-band__card">
    <h2 id="cta-h">${esc(c.cta.heading)}</h2>
    ${landing ? `<div class="stop stop--land" data-stop="land" data-side="right">${pad('land')}</div>` : ''}
    <a class="btn btn--white" href="${esc(c.cta.href)}">${esc(c.cta.label)}</a>
  </div>
</section>`;
}

export function footer(c) {
  const links = c.nav.map((n) => `<li><a href="${esc(n.href)}">${esc(n.label)}</a></li>`).join('');
  const social = c.footer.social.map((s) => `<li><a href="${esc(s.href)}" aria-label="${esc(s.network)}"${isExternal(s.href) && s.network === 'Facebook' ? ' rel="noopener"' : ''}>${icons[s.network.toLowerCase()]}</a></li>`).join('');
  return `
<footer class="site-footer">
  <div class="site-footer__inner">
    <a class="brand brand--footer" href="/"><img src="${c.site.logo.src}" alt="${esc(c.site.logo.alt)}" width="${c.site.logo.width}" height="${c.site.logo.height}" loading="lazy" decoding="async"></a>
    <nav aria-label="Footer"><ul class="footer-nav">${links}</ul></nav>
    <ul class="social">${social}</ul>
  </div>
</footer>`;
}

export function pageHeader(title) {
  return `
<section class="page-head">
  <div class="page-head__inner"><h1 data-reveal>${esc(title)}</h1></div>
  <svg class="page-head__water" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path class="page-head__shore" d="M0 120 L0 78 C 240 40, 420 104, 720 76 S 1180 34, 1440 70 L1440 120 Z" fill="#f8fbfe"/>
    <path class="page-head__track" d="M0 96 C 240 58, 420 122, 720 94 S 1180 52, 1440 88" fill="none" stroke="#ffffff" stroke-width="2" stroke-dasharray="4 8" opacity=".9" vector-effect="non-scaling-stroke"/>
  </svg>
</section>`;
}

export function shell(c, page, current, body, { entry = '/js/main.js', landing = false, cta = true } = {}) {
  return `${head(c, page, { entry })}
<body>
${header(c, current)}
<main id="main" tabindex="-1">
${body}
${cta ? ctaBand(c, { landing }) : ''}
</main>
${footer(c)}
</body>
</html>
`;
}
