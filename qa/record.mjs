// Records a smooth scroll of a page and measures frame times. Usage: node qa/record.mjs <path> <seconds> <name> [width]
import { chromium } from '../recon/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const [, , path = '/', secs = '40', name = 'home', w = '1440'] = process.argv;
const W = +w, H = W < 500 ? 844 : 900;
fs.mkdirSync('qa/video', { recursive: true });
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: W, height: H }, recordVideo: { dir: 'qa/video/tmp', size: { width: W < 500 ? 390 : 1280, height: W < 500 ? 844 : 800 } } });
const p = await ctx.newPage();
await p.goto('http://localhost:5181' + path, { waitUntil: 'networkidle' });
await p.waitForTimeout(1500);
const stats = await p.evaluate(async (ms) => {
  const max = document.documentElement.scrollHeight - innerHeight;
  const frames = []; let last = performance.now(); const t0 = last;
  return await new Promise((res) => {
    function tick(now) {
      frames.push(now - last); last = now;
      const t = Math.min(1, (now - t0) / ms);
      const e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      window.scrollTo(0, e * max);
      if (t < 1) requestAnimationFrame(tick); else {
        frames.shift(); const s = frames.slice().sort((a, b) => a - b);
        res({ frames: frames.length, avgFps: +(1000 / (frames.reduce((a, b) => a + b, 0) / frames.length)).toFixed(1), p95ms: +s[Math.floor(s.length * .95)].toFixed(1), over20ms: frames.filter((f) => f > 20).length });
      }
    }
    requestAnimationFrame(tick);
  });
}, (+secs) * 1000);
await p.waitForTimeout(1500);
const v = p.video(); await ctx.close(); const src = await v.path(); fs.renameSync(src, `qa/video/${name}.webm`);
await b.close();
console.log(name, JSON.stringify(stats));
