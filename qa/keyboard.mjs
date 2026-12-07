import { chromium } from '../recon/node_modules/playwright/index.mjs';
const b = await chromium.launch();
const out = {};
for (const [path, w] of [['/', 1440], ['/contact-us/', 1440], ['/', 390]]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 } });
  await p.goto('http://localhost:5181' + path, { waitUntil: 'networkidle' });
  const seq = [];
  for (let i = 0; i < 26; i++) {
    await p.keyboard.press('Tab');
    seq.push(await p.evaluate(() => { const e = document.activeElement; const r = e.getBoundingClientRect(); const vis = getComputedStyle(e).visibility !== 'hidden' && r.width > 0; return `${e.tagName.toLowerCase()}:${(e.getAttribute('aria-label') || e.textContent || e.placeholder || e.name || '').trim().slice(0, 28)}${vis ? '' : ' [INVISIBLE]'}`; }));
  }
  if (w === 390) {
    await p.goto('http://localhost:5181/', { waitUntil: 'networkidle' });
    await p.focus('[data-nav-toggle]'); await p.keyboard.press('Enter');
    seq.push('menu open: ' + await p.evaluate(() => document.querySelector('[data-nav]').classList.contains('is-open') + ' expanded=' + document.querySelector('[data-nav-toggle]').getAttribute('aria-expanded')));
    await p.keyboard.press('Escape');
    seq.push('after Esc: ' + await p.evaluate(() => document.querySelector('[data-nav]').classList.contains('is-open')));
  }
  out[`${path}@${w}`] = seq;
  await p.close();
}
await b.close();
console.log(JSON.stringify(out, null, 1));
