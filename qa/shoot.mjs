// Usage: node qa/shoot.mjs <path> <width> <steps> [outPrefix] [--reduced]
import { chromium } from '../recon/node_modules/playwright/index.mjs';
const [, , path = '/', w = '1440', steps = '8', prefix = 'home', flag] = process.argv;
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: +w, height: +w < 500 ? 844 : 900 }, reducedMotion: flag === '--reduced' ? 'reduce' : 'no-preference' });
const p = await ctx.newPage();
const errs = [];
p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.text()); });
p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
await p.goto('http://localhost:5180' + path, { waitUntil: 'networkidle' });
await p.waitForTimeout(800);
const H = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight);
const n = +steps;
for (let i = 0; i <= n; i++) {
  const y = Math.round((H * i) / n);
  await p.evaluate((y) => { window.scrollTo(0, y); }, y);
  await p.waitForTimeout(1300);
  await p.screenshot({ path: `qa/shots/${prefix}-${w}-${String(i).padStart(2, '0')}.png` });
}
console.log('H', H, 'errors', JSON.stringify(errs));
await b.close();
