// Original top-down illustrations. Palette: client tokens only (see design-tokens.json)
// plus neutrals and tints. Nothing here depicts application equipment, products, or
// changes in water condition.

export const drone = (cls = '') => `
<svg class="drone-svg ${cls}" viewBox="-60 -60 120 120" aria-hidden="true" focusable="false">
  <g class="drone-arms" stroke="#202332" stroke-width="6" stroke-linecap="round">
    <line x1="-30" y1="-30" x2="30" y2="30"/><line x1="30" y1="-30" x2="-30" y2="30"/>
  </g>
  <g class="drone-rotors">
    ${[[-32, -32], [32, -32], [-32, 32], [32, 32]].map(([x, y]) => `
    <g transform="translate(${x} ${y})">
      <circle r="19" fill="rgba(255,255,255,.55)" stroke="#3d72e7" stroke-width="2"/>
      <g class="rotor"><rect x="-17" y="-2.2" width="34" height="4.4" rx="2.2" fill="#202332"/></g>
      <circle r="3.4" fill="#202332"/>
    </g>`).join('')}
  </g>
  <rect x="-17" y="-20" width="34" height="40" rx="11" fill="#ffffff" stroke="#202332" stroke-width="3"/>
  <rect x="-11" y="-13" width="22" height="9" rx="4.5" fill="#3d72e7"/>
  <circle cx="0" cy="8" r="5.5" fill="#202332"/><circle cx="1.4" cy="6.6" r="1.6" fill="#53a0fe"/>
</svg>`;

// Flat-top landing pad (dock + H mark)
export const pad = (kind = 'launch') => `
<svg class="pad pad--${kind}" viewBox="0 0 160 160" aria-hidden="true" focusable="false">
  <rect x="6" y="6" width="148" height="148" rx="22" fill="#ffffff" stroke="#d5e4f1" stroke-width="3"/>
  <circle cx="80" cy="80" r="62" fill="none" stroke="#3d72e7" stroke-width="3" stroke-dasharray="8 8" opacity=".7"/>
  <path d="M58 52v56M102 52v56M58 80h44" stroke="#e3ebf3" stroke-width="9" stroke-linecap="round" fill="none"/>
</svg>`;

const lily = (x, y, r, rot = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 0 L${r} ${-r * 0.18} A${r} ${r} 0 1 0 ${r} ${r * 0.18} Z" fill="#29c4a9" opacity=".9"/><path d="M0 0 L${r * 0.8} 0" stroke="#1f9e88" stroke-width="1.2"/></g>`;
const reed = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><circle r="9" fill="#29c4a9" opacity=".35"/><circle r="5" fill="#29c4a9"/><circle r="2" fill="#1f9e88"/></g>`;

function scatter(n, w, h, seed, fn) {
  let s = seed;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: n }, () => fn(rnd() * w, rnd() * h, rnd)).join('');
}

// Each feature is drawn in a 240x240 box centered on its anchor.
export const features = {
  lily: () => `
<svg viewBox="0 0 240 240" aria-hidden="true" focusable="false">
  ${lily(70, 90, 16, 20)}${lily(98, 72, 12, 140)}${lily(110, 108, 18, 260)}${lily(80, 128, 11, 80)}
  ${lily(148, 150, 14, 200)}${lily(170, 128, 10, 320)}${lily(132, 176, 12, 40)}
  ${scatter(14, 60, 200, 7, (x, y) => reed(190 + x * 0.6, 20 + y, 0.8))}
</svg>`,

  aerator: () => `
<svg viewBox="0 0 240 240" aria-hidden="true" focusable="false">
  <path d="M120 120 C 170 130, 200 160, 236 168" stroke="#202332" stroke-width="2" stroke-dasharray="6 6" fill="none" opacity=".45"/>
  <rect x="214" y="152" width="22" height="30" rx="4" fill="#ffffff" stroke="#202332" stroke-width="2.5"/>
  <g class="loop-rings">
    <circle class="ring r1" cx="120" cy="120" r="22" fill="none" stroke="#ffffff" stroke-width="3"/>
    <circle class="ring r2" cx="120" cy="120" r="22" fill="none" stroke="#ffffff" stroke-width="3"/>
    <circle class="ring r3" cx="120" cy="120" r="22" fill="none" stroke="#ffffff" stroke-width="3"/>
  </g>
  ${scatter(22, 34, 34, 3, (x, y) => `<circle cx="${103 + x}" cy="${103 + y}" r="2.2" fill="#ffffff" opacity=".9"/>`)}
</svg>`,

  fountain: () => `
<svg viewBox="0 0 240 240" aria-hidden="true" focusable="false">
  <g class="loop-rings">
    <circle class="ring r1" cx="120" cy="120" r="30" fill="none" stroke="#ffffff" stroke-width="2.5"/>
    <circle class="ring r2" cx="120" cy="120" r="30" fill="none" stroke="#ffffff" stroke-width="2.5"/>
    <circle class="ring r3" cx="120" cy="120" r="30" fill="none" stroke="#ffffff" stroke-width="2.5"/>
  </g>
  ${Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2, r1 = 10, r2 = 34 + (i % 3) * 6;
    return `<line x1="${120 + Math.cos(a) * r1}" y1="${120 + Math.sin(a) * r1}" x2="${120 + Math.cos(a) * r2}" y2="${120 + Math.sin(a) * r2}" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>`;
  }).join('')}
  <circle cx="120" cy="120" r="9" fill="#ffffff" stroke="#3d72e7" stroke-width="3"/>
</svg>`,

  mower: () => `
<svg viewBox="0 0 240 240" aria-hidden="true" focusable="false">
  ${scatter(26, 120, 220, 11, (x, y) => reed(120 + x, 10 + y, 0.75))}
  <path d="M60 230 C 70 180, 64 130, 96 96" stroke="#202332" stroke-width="2" stroke-dasharray="3 7" fill="none" opacity=".5"/>
  <path d="M78 232 C 88 182, 82 132, 114 98" stroke="#202332" stroke-width="2" stroke-dasharray="3 7" fill="none" opacity=".5"/>
  <g transform="translate(104 86) rotate(38)">
    <rect x="-24" y="-30" width="11" height="62" rx="4" fill="#202332"/>
    <rect x="13" y="-30" width="11" height="62" rx="4" fill="#202332"/>
    <rect x="-15" y="-26" width="30" height="40" rx="5" fill="#ffffff" stroke="#202332" stroke-width="2.5"/>
    <rect x="-10" y="-20" width="20" height="14" rx="3" fill="#53a0fe"/>
    <rect x="-22" y="-44" width="44" height="10" rx="3" fill="#ffffff" stroke="#202332" stroke-width="2.5"/>
  </g>
</svg>`,

  reeds: () => `
<svg viewBox="0 0 240 240" aria-hidden="true" focusable="false">
  ${scatter(46, 170, 190, 5, (x, y, r) => reed(35 + x, 25 + y, 0.7 + r() * 0.6))}
</svg>`,

  panel: () => `
<svg viewBox="0 0 240 240" aria-hidden="true" focusable="false">
  <path d="M84 120 C 130 120, 150 90, 196 84" stroke="#202332" stroke-width="2" stroke-dasharray="6 6" fill="none" opacity=".45"/>
  <circle cx="84" cy="120" r="24" fill="none" stroke="#ffffff" stroke-width="2.5" opacity=".7"/>
  <circle cx="84" cy="120" r="9" fill="#ffffff" stroke="#3d72e7" stroke-width="3"/>
  <rect x="186" y="66" width="34" height="38" rx="4" fill="#ffffff" stroke="#202332" stroke-width="2.5"/>
  <rect x="193" y="74" width="20" height="8" rx="2" fill="#53a0fe"/>
  <circle cx="198" cy="92" r="3" fill="#202332"/><circle cx="208" cy="92" r="3" fill="#202332"/>
</svg>`,

  utv: () => `
<svg viewBox="0 0 240 240" aria-hidden="true" focusable="false">
  <path d="M150 0 C 160 80, 150 160, 168 240" stroke="#dfe9f2" stroke-width="34" fill="none"/>
  <g transform="translate(160 118) rotate(-6)">
    <rect x="-28" y="-40" width="12" height="80" rx="4" fill="#202332"/>
    <rect x="16" y="-40" width="12" height="80" rx="4" fill="#202332"/>
    <rect x="-18" y="-36" width="36" height="30" rx="6" fill="#ffffff" stroke="#202332" stroke-width="2.5"/>
    <rect x="-12" y="-30" width="24" height="12" rx="3" fill="#53a0fe"/>
    <rect x="-18" y="-2" width="36" height="34" rx="3" fill="#ffffff" stroke="#202332" stroke-width="2.5"/>
    <line x1="-12" y1="8" x2="12" y2="8" stroke="#202332" stroke-width="2"/><line x1="-12" y1="18" x2="12" y2="18" stroke="#202332" stroke-width="2"/>
  </g>
</svg>`,

  // Vegetation patches that drift through the survey frame during the pinned mapping stop.
  patches: () => `
<svg viewBox="0 0 240 240" aria-hidden="true" focusable="false">
  ${scatter(9, 80, 60, 21, (x, y, r) => reed(40 + x, 40 + y, 0.7 + r() * 0.4))}
  <rect class="outline" x="22" y="22" width="120" height="96" rx="20" fill="none" stroke="#202332" stroke-width="2" stroke-dasharray="6 6"/>
  ${lily(160, 170, 14, 30)}${lily(184, 186, 10, 200)}${lily(170, 200, 12, 120)}
  <rect class="outline" x="134" y="146" width="80" height="76" rx="18" fill="none" stroke="#202332" stroke-width="2" stroke-dasharray="6 6"/>
</svg>`,
};

// Survey frame used at the Aerial Surveys & Mapping stop.
export const surveyFrame = () => `
<svg class="survey-frame" viewBox="0 0 300 300" aria-hidden="true" focusable="false">
  <g class="grid" stroke="#ffffff" stroke-width="1.2" opacity=".85">
    ${[60, 120, 180, 240].map((v) => `<line class="g" x1="${v}" y1="0" x2="${v}" y2="300"/><line class="g" x1="0" y1="${v}" x2="300" y2="${v}"/>`).join('')}
  </g>
  <rect class="scan" x="0" y="0" width="300" height="3" fill="#ffffff" opacity=".9"/>
  <g class="brackets" stroke="#202332" stroke-width="4" fill="none" stroke-linecap="round">
    <path d="M2 40V2h38M260 2h38v38M298 260v38h-38M40 298H2v-38"/>
  </g>
</svg>`;

// Original service-card illustrations (Services page) for portfolio items whose
// live featured image shows spray equipment or is missing.
export const cardArt = {
  'lake-pond-management': () => card(features.lily()),
  'non-native-invasive-vegetation-control': () => card(features.reeds()),
  'aquatic-vegetation-mowing': () => card(features.mower()),
  'service-equipment': () => card(features.utv()),
};
function card(inner) {
  return `<div class="card-art" aria-hidden="true"><svg class="card-art__water" viewBox="0 0 295 300" preserveAspectRatio="none"><defs><linearGradient id="cw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b87da"/><stop offset="1" stop-color="#04e2d4"/></linearGradient></defs><path d="M-10 40 C 80 60, 60 160, 150 170 S 260 260, 310 250 L310 -10 L-10 -10Z" fill="#f8fbfe"/><path d="M-10 40 C 80 60, 60 160, 150 170 S 260 260, 310 250 L310 310 L-10 310Z" fill="url(#cw)"/></svg>${inner}</div>`;
}

export const icons = {
  facebook: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1z"/></svg>',
  rss: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M5 17.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0zM4 10v2.6a7.4 7.4 0 0 1 7.4 7.4H14A10 10 0 0 0 4 10zm0-5v2.6A12.4 12.4 0 0 1 16.4 20H19A15 15 0 0 0 4 5z"/></svg>',
  chevron: '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  external: '',
};
