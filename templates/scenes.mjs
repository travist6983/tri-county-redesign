// "Drone camera" scenes for the homepage stops. Top-down, original, brand palette plus
// neutrals and tints. Decorative only (aria-hidden); no text, no application equipment,
// no change in water condition.

const W = 560, H = 260;
let uid = 0;

function rng(seed) {
  let s = seed;
  return () => ((s = (s * 9301 + 49297) % 233280) / 233280);
}
const n1 = (v) => v.toFixed(1);

const waterDef = (id) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b87da"/><stop offset=".55" stop-color="#0fb6d6"/><stop offset="1" stop-color="#04e2d4"/></linearGradient>`;
const land = '#eef4f8';
const bank = '#def3f5';

export const tree = (x, y, r) => {
  const lobes = [[0, 0, 1], [-0.42, -0.3, 0.62], [0.45, -0.22, 0.58], [0.1, 0.45, 0.6], [-0.35, 0.35, 0.5]];
  return `<g transform="translate(${n1(x)} ${n1(y)})"><circle cx="${n1(r * 0.14)}" cy="${n1(r * 0.16)}" r="${n1(r * 0.8)}" fill="#1f9e88" opacity=".18"/>${lobes.map(([dx, dy, k]) => `<circle cx="${n1(dx * r)}" cy="${n1(dy * r)}" r="${n1(k * r * 0.78)}" fill="#29c4a9" opacity=".55"/>`).join('')}<circle r="${n1(r * 0.12)}" fill="#1f9e88" opacity=".6"/></g>`;
};
const reed = (x, y, s = 1) => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${n1(s)})"><circle r="9" fill="#29c4a9" opacity=".35"/><circle r="5" fill="#29c4a9"/><circle r="2" fill="#1f9e88"/></g>`;
const lily = (x, y, r, rot = 0) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${rot})"><path d="M0 0 L${r} ${n1(-r * 0.18)} A${r} ${r} 0 1 0 ${r} ${n1(r * 0.18)} Z" fill="#29c4a9"/><path d="M0 0 L${n1(r * 0.8)} 0" stroke="#1f9e88" stroke-width="1.2"/></g>`;
const shimmer = (r, n, box) => Array.from({ length: n }, (_, i) => {
  const x = box[0] + r() * box[2], y = box[1] + r() * box[3], w = 10 + r() * 22;
  return `<line class="shimmer" style="--d:${n1(r() * 4)}s" x1="${n1(x)}" y1="${n1(y)}" x2="${n1(x + w)}" y2="${n1(y)}" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".45"/>`;
}).join('');
const rings = (x, y, r, sw = 2.5) => `<g class="loop-rings">${[1, 2, 3].map((k) => `<circle class="ring r${k}" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#ffffff" stroke-width="${sw}"/>`).join('')}</g>`;

const svg = (body, defs = '') => `<svg class="scene" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs>${defs}</defs>${body}</svg>`;

export const scenes = {
  // Pond & Lake Management: a pond corner with lily pads, cattails, a dock and shade trees
  lily() {
    const id = `sw${uid++}`, r = rng(4);
    const pond = 'M130 260 C 110 196, 160 128, 252 104 S 420 38, 560 64 L560 260 Z';
    const shore = [[150, 200], [170, 160], [205, 128], [250, 108], [300, 92], [360, 74], [420, 60], [480, 56]];
    return svg(`
  <rect width="${W}" height="${H}" fill="${land}"/>
  ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M-10 ${30 + i * 18} C 60 ${20 + i * 18}, 120 ${44 + i * 18}, 190 ${22 + i * 16}" stroke="#29c4a9" stroke-width="7" opacity=".1" fill="none"/>`).join('')}
  <path d="${pond}" fill="${bank}" stroke="${bank}" stroke-width="26" stroke-linejoin="round"/>
  <path d="${pond}" fill="url(#${id})"/>
  ${shimmer(r, 9, [270, 130, 260, 110])}
  <g transform="translate(236 118) rotate(-28)"><rect x="-8" y="-4" width="16" height="70" rx="2" fill="#ffffff" stroke="#202332" stroke-width="2"/>${[8, 20, 32, 44, 56].map((y) => `<line x1="-8" y1="${y}" x2="8" y2="${y}" stroke="#202332" stroke-width="1" opacity=".35"/>`).join('')}</g>
  ${[[330, 170, 15, 20], [356, 152, 11, 140], [372, 186, 17, 260], [312, 204, 11, 80], [452, 132, 13, 200], [478, 150, 10, 320], [430, 212, 12, 40], [404, 228, 9, 110]]
    .map(([x, y, s, rot], i) => `<g class="bob" style="--d:${(i * 0.37).toFixed(2)}s">${lily(x, y, s, rot)}</g>`).join('')}
  ${shore.map(([x, y], i) => reed(x + (i % 2 ? 6 : -4), y - 14 + (i % 3) * 4, 0.7)).join('')}
  ${[[40, 200, 30], [86, 232, 24], [22, 128, 22], [110, 170, 18], [60, 64, 26], [250, 30, 22], [180, 50, 16]].map(([x, y, s]) => tree(x, y, s)).join('')}`, waterDef(id));
  },

  // Aeration Systems: three diffuser boils, airline to a shore cabinet
  aerator() {
    const id = `sw${uid++}`, r = rng(9);
    const boils = [[230, 104], [372, 162], [478, 78]];
    const shore = 'M0 178 C 70 170, 120 206, 160 260 L0 260 Z';
    return svg(`
  <rect width="${W}" height="${H}" fill="url(#${id})"/>
  ${shimmer(r, 10, [180, 20, 360, 220])}
  <path d="${shore}" fill="${bank}" stroke="${bank}" stroke-width="22" stroke-linejoin="round"/>
  <path d="${shore}" fill="${land}"/>
  ${tree(34, 236, 22)}${tree(84, 250, 16)}
  ${boils.map(([x, y]) => `<path d="M85 206 C ${x - 120} ${y + 90}, ${x - 40} ${y + 30}, ${x} ${y}" stroke="#202332" stroke-width="2" stroke-dasharray="6 6" fill="none" opacity=".35"/>`).join('')}
  <g transform="translate(70 190)"><rect width="30" height="36" rx="4" fill="#ffffff" stroke="#202332" stroke-width="2.5"/><rect x="6" y="7" width="18" height="7" rx="2" fill="#53a0fe"/><circle class="blink" cx="15" cy="25" r="3.2" fill="#04e2d4"/></g>
  ${boils.map(([x, y], i) => `${rings(x, y, 16)}<g class="fizz" style="--d:${i * 0.6}s">${Array.from({ length: 16 }, () => `<circle cx="${n1(x - 13 + r() * 26)}" cy="${n1(y - 13 + r() * 26)}" r="${n1(1.4 + r() * 1.6)}" fill="#ffffff" opacity=".9"/>`).join('')}</g>`).join('')}`, waterDef(id));
  },

  // Invasive Vegetation Control: reed stands at a marsh edge, one being outlined
  reeds() {
    const id = `sw${uid++}`, r = rng(13);
    const water = 'M300 0 C 280 70, 340 120, 320 180 S 360 240, 350 260 L560 260 L560 0 Z';
    const stand = (cx, cy, n, rad, seed) => { const q = rng(seed); return Array.from({ length: n }, () => { const a = q() * Math.PI * 2, d = Math.sqrt(q()) * rad; return reed(cx + Math.cos(a) * d * 1.3, cy + Math.sin(a) * d, 0.55 + q() * 0.5); }).join(''); };
    return svg(`
  <rect width="${W}" height="${H}" fill="${land}"/>
  <path d="${water}" fill="${bank}" stroke="${bank}" stroke-width="24" stroke-linejoin="round"/>
  <path d="${water}" fill="url(#${id})"/>
  ${shimmer(r, 8, [360, 20, 180, 220])}
  <path d="M0 150 C 80 140, 150 190, 240 168 S 300 150, 318 150" stroke="#cfe9ef" stroke-width="14" fill="none" stroke-linecap="round"/>
  <g class="sway" style="--d:0s">${stand(96, 74, 26, 46, 3)}</g>
  <g class="sway" style="--d:.8s">${stand(212, 222, 22, 38, 8)}</g>
  <g class="sway" style="--d:1.6s">${stand(250, 72, 18, 32, 17)}</g>
  <rect class="ants" x="30" y="16" width="134" height="116" rx="26" fill="none" stroke="#202332" stroke-width="2" stroke-dasharray="7 7"/>
  ${lily(420, 120, 12, 30)}${lily(446, 138, 9, 200)}${lily(470, 196, 11, 120)}
  ${tree(30, 222, 20)}`, waterDef(id));
  },

  // Fountain Maintenance Services: fountain, power cable to a shore panel, service boat
  panel() {
    const id = `sw${uid++}`, r = rng(21);
    const shore = 'M300 0 C 330 50, 420 74, 560 70 L560 0 Z';
    const cx = 250, cy = 140;
    return svg(`
  <rect width="${W}" height="${H}" fill="url(#${id})"/>
  ${shimmer(r, 10, [20, 20, 500, 220])}
  <path d="${shore}" fill="${bank}" stroke="${bank}" stroke-width="22" stroke-linejoin="round"/>
  <path d="${shore}" fill="${land}"/>
  ${tree(338, 20, 16)}${tree(524, 64, 18)}
  <path d="M${cx} ${cy} C 300 120, 340 60, 398 44" stroke="#202332" stroke-width="2" stroke-dasharray="6 6" fill="none" opacity=".4"/>
  <g transform="translate(386 14)"><rect width="34" height="38" rx="4" fill="#ffffff" stroke="#202332" stroke-width="2.5"/><rect x="7" y="7" width="20" height="8" rx="2" fill="#53a0fe"/><circle class="blink" cx="11" cy="27" r="3" fill="#04e2d4"/><circle cx="23" cy="27" r="3" fill="#202332"/></g>
  ${rings(cx, cy, 30)}
  <g class="spray">${Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2, r1 = 10, r2 = 36 + (i % 3) * 7;
    return `<line x1="${n1(cx + Math.cos(a) * r1)}" y1="${n1(cy + Math.sin(a) * r1)}" x2="${n1(cx + Math.cos(a) * r2)}" y2="${n1(cy + Math.sin(a) * r2)}" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>`;
  }).join('')}</g>
  <circle cx="${cx}" cy="${cy}" r="9" fill="#ffffff" stroke="#3d72e7" stroke-width="3"/>
  <g class="drift" transform="translate(110 196) rotate(-18)"><path d="M-30 0 C -30 -12, 10 -14, 30 0 C 10 14, -30 12, -30 0 Z" fill="#ffffff" stroke="#202332" stroke-width="2.5"/><rect x="-14" y="-5" width="16" height="10" rx="3" fill="#53a0fe"/><rect x="-36" y="-4" width="7" height="8" rx="2" fill="#202332"/></g>`, waterDef(id));
  },

  // Service Equipment: truck and trailer on the access road, a tracked UTV on the bank
  utv() {
    const id = `sw${uid++}`;
    const water = 'M330 260 C 350 210, 420 186, 470 150 S 540 110, 560 112 L560 260 Z';
    const track = 'M40 60 C 120 80, 160 150, 250 170 S 360 150, 400 120 S 300 40, 200 60 S 60 120, 40 60 Z';
    return svg(`
  <rect width="${W}" height="${H}" fill="${land}"/>
  <rect x="0" y="0" width="${W}" height="38" fill="#e3ebf3"/>
  <line x1="0" y1="19" x2="${W}" y2="19" stroke="#ffffff" stroke-width="2.5" stroke-dasharray="16 14"/>
  <g transform="translate(150 19)"><rect x="-58" y="-11" width="58" height="22" rx="3" fill="#ffffff" stroke="#202332" stroke-width="2.2"/>${[-48, -38, -28, -18].map((x) => `<line x1="${x}" y1="-11" x2="${x}" y2="11" stroke="#202332" stroke-width="1" opacity=".3"/>`).join('')}<rect x="6" y="-12" width="44" height="24" rx="5" fill="#ffffff" stroke="#202332" stroke-width="2.2"/><rect x="34" y="-9" width="12" height="18" rx="3" fill="#53a0fe"/><line x1="0" y1="0" x2="6" y2="0" stroke="#202332" stroke-width="2.5"/></g>
  <path d="${water}" fill="${bank}" stroke="${bank}" stroke-width="24" stroke-linejoin="round"/>
  <path d="${water}" fill="url(#${id})"/>
  ${[[360, 222], [384, 200], [410, 184], [440, 166]].map(([x, y]) => reed(x - 12, y - 18, 0.7)).join('')}
  <path id="utv-track" d="${track}" stroke="#dfe9f2" stroke-width="22" fill="none" stroke-linejoin="round"/>
  <path d="${track}" stroke="#ffffff" stroke-width="2" stroke-dasharray="3 9" fill="none" opacity=".9"/>
  ${tree(470, 64, 26)}${tree(520, 86, 18)}${tree(40, 200, 24)}${tree(96, 236, 18)}
  <g class="utv"><g transform="rotate(90)"><rect x="-14" y="-20" width="7" height="40" rx="3" fill="#202332"/><rect x="7" y="-20" width="7" height="40" rx="3" fill="#202332"/><rect x="-9" y="-18" width="18" height="15" rx="3" fill="#ffffff" stroke="#202332" stroke-width="2"/><rect x="-6" y="-15" width="12" height="6" rx="2" fill="#53a0fe"/><rect x="-9" y="-1" width="18" height="17" rx="2" fill="#ffffff" stroke="#202332" stroke-width="2"/></g>
    <animateMotion dur="14s" repeatCount="indefinite" rotate="auto"><mpath href="#utv-track"/></animateMotion></g>`, waterDef(id));
  },
};

// Six aerial tiles for the settings the About Us intro names (decorative).
export function siteTiles() {
  const t = (body, i) => `<li style="--i:${i}"><svg viewBox="0 0 150 100" aria-hidden="true" focusable="false"><defs>${waterDef(`tw${i}`)}</defs><rect width="150" height="100" fill="${land}"/>${body.replace(/WATER/g, `url(#tw${i})`)}</svg></li>`;
  const tiles = [
    // backyard farm pond
    `${[0, 1, 2, 3, 4, 5, 6].map((k) => `<line x1="0" y1="${8 + k * 14}" x2="150" y2="${2 + k * 14}" stroke="#29c4a9" stroke-width="6" opacity=".14"/>`).join('')}<ellipse cx="92" cy="56" rx="34" ry="24" fill="${bank}"/><ellipse cx="92" cy="56" rx="28" ry="19" fill="WATER"/><rect x="18" y="18" width="22" height="16" rx="2" fill="#ffffff" stroke="#202332" stroke-width="1.5"/>${tree(30, 74, 10)}`,
    // inland lake
    `<path d="M10 30 C 30 6, 120 2, 140 30 S 130 96, 70 92 S -6 60, 10 30 Z" fill="${bank}"/><path d="M18 32 C 36 12, 116 10, 132 32 S 124 88, 70 84 S 4 58, 18 32 Z" fill="WATER"/>${tree(8, 8, 9)}${tree(142, 90, 9)}${tree(144, 10, 7)}${[[34, 92], [52, 95], [102, 94]].map(([x, y]) => `<rect x="${x - 5}" y="${y - 4}" width="10" height="8" rx="1.5" fill="#ffffff" stroke="#202332" stroke-width="1.2"/>`).join('')}`,
    // canal
    `<rect x="0" y="38" width="150" height="26" fill="${bank}"/><rect x="0" y="42" width="150" height="18" fill="WATER"/>${[12, 46, 80, 114].map((x) => `<rect x="${x}" y="10" width="24" height="18" rx="2" fill="#ffffff" stroke="#202332" stroke-width="1.3"/><rect x="${x + 6}" y="74" width="24" height="18" rx="2" fill="#ffffff" stroke="#202332" stroke-width="1.3"/><line x1="${x}" y1="19" x2="${x + 24}" y2="19" stroke="#202332" stroke-width="1" opacity=".4"/><line x1="${x + 6}" y1="83" x2="${x + 30}" y2="83" stroke="#202332" stroke-width="1" opacity=".4"/><rect x="${x + 9}" y="34" width="6" height="10" fill="#ffffff" stroke="#202332" stroke-width="1"/>`).join('')}`,
    // marina
    `<rect x="0" y="0" width="150" height="100" fill="WATER"/><rect x="0" y="0" width="150" height="18" fill="${land}"/><rect x="0" y="16" width="150" height="4" fill="${bank}"/><rect x="70" y="18" width="8" height="70" fill="#ffffff" stroke="#202332" stroke-width="1.2"/>${[32, 50, 68].map((y) => `<rect x="44" y="${y}" width="60" height="4" fill="#ffffff" stroke="#202332" stroke-width="1"/><path d="M${52} ${y + 9} c 0 -4 12 -4 16 0 c -4 4 -16 4 -16 0 z" fill="#ffffff" stroke="#202332" stroke-width="1.2"/><path d="M${84} ${y + 9} c 0 -4 12 -4 16 0 c -4 4 -16 4 -16 0 z" fill="#ffffff" stroke="#202332" stroke-width="1.2"/>`).join('')}`,
    // wetlands & marshes
    `<path d="M-4 70 C 30 50, 50 84, 80 60 S 120 30, 154 40" stroke="${bank}" stroke-width="16" fill="none"/><path d="M-4 70 C 30 50, 50 84, 80 60 S 120 30, 154 40" stroke="WATER" stroke-width="9" fill="none"/>${(() => { const q = rng(31); return Array.from({ length: 22 }, () => reed(q() * 150, q() * 100, 0.45 + q() * 0.3)).join(''); })()}`,
    // road and trail right-of-way
    `<path d="M-6 84 L156 22" stroke="#e3ebf3" stroke-width="22"/><path d="M-6 84 L156 22" stroke="#ffffff" stroke-width="1.6" stroke-dasharray="7 7"/><path d="M-6 102 L156 40" stroke="${bank}" stroke-width="9"/><path d="M-6 102 L156 40" stroke="WATER" stroke-width="4"/><path d="M-6 64 L156 2" stroke="#29c4a9" stroke-width="8" opacity=".18"/>${tree(24, 18, 11)}${tree(130, 82, 12)}`,
  ];
  return `<ul class="tiles" aria-hidden="true">${tiles.map(t).join('')}</ul>`;
}

// Seal beside the licensing statement: shield + check, drawn on entry.
export const seal = () => `
<svg class="seal" viewBox="0 0 80 80" aria-hidden="true" focusable="false">
  <circle cx="40" cy="40" r="38" fill="#ffffff"/>
  <circle class="seal__ring" cx="40" cy="40" r="33" fill="none" stroke="#04e2d4" stroke-width="2.5" stroke-dasharray="4 5"/>
  <path class="seal__shield" d="M40 16 L58 23 V39 C58 51 50 59 40 63 C30 59 22 51 22 39 V23 Z" fill="#0c71c3"/>
  <path class="seal__check" d="M31 40 L38 47 L50 33" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

// Camera frame around a scene or photo.
export const cam = (inner, cls = '') => `<figure class="cam ${cls}" data-reveal><div class="cam__media">${inner}</div><div class="cam__hud" aria-hidden="true"><span class="cam__live"></span><svg class="cam__status" viewBox="0 0 46 14"><rect x="0" y="8" width="3" height="6" rx="1" fill="#fff"/><rect x="5" y="5" width="3" height="9" rx="1" fill="#fff"/><rect x="10" y="2" width="3" height="12" rx="1" fill="#fff"/><rect x="20" y="2" width="22" height="11" rx="2.5" fill="none" stroke="#fff" stroke-width="1.6"/><rect x="22.5" y="4.5" width="14" height="6" rx="1" fill="#fff"/><rect x="42.5" y="5" width="2.5" height="5" rx="1" fill="#fff"/></svg><svg class="cam__cross" viewBox="0 0 30 30"><path d="M15 3v8M15 19v8M3 15h8M19 15h8" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle cx="15" cy="15" r="2" fill="#fff"/></svg></div></figure>`;
