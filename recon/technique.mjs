import { chromium } from 'playwright';
import fs from 'node:fs';
const sites = ['https://unitedcarriers.com/', 'https://www.apple.com/iphone/', 'https://drone.riotters.com/', 'https://cerebrium.ai/'];
fs.mkdirSync('shots/technique', { recursive: true });
const b = await chromium.launch();
const report = {};
for (const url of sites) {
  const key = new URL(url).hostname.replace(/^www\./, '').split('.')[0];
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const scripts = new Set();
  p.on('request', (r) => { if (r.resourceType() === 'script') scripts.add(r.url()); });
  try {
    await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await p.waitForTimeout(3000);
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let i = 0; i < 5; i++) {
      await p.evaluate((y) => window.scrollTo(0, y), Math.round((H * i) / 5));
      await p.waitForTimeout(1200);
      await p.screenshot({ path: `shots/technique/${key}-${i}.png` });
    }
    report[key] = await p.evaluate(() => ({
      gsap: !!window.gsap, ScrollTrigger: !!window.ScrollTrigger, lenis: !!window.lenis || !!document.querySelector('.lenis, html.lenis'),
      locomotive: !!document.querySelector('[data-scroll-container]'),
      canvases: document.querySelectorAll('canvas').length, videos: document.querySelectorAll('video').length,
      svgPaths: document.querySelectorAll('svg path').length,
      pinSpacers: document.querySelectorAll('.pin-spacer').length,
      sticky: [...document.querySelectorAll('*')].filter((e) => getComputedStyle(e).position === 'sticky').length,
      webgl: [...document.querySelectorAll('canvas')].some((c) => { try { return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } }),
      fonts: [...new Set([...document.querySelectorAll('h1,h2,p')].slice(0, 30).map((e) => getComputedStyle(e).fontFamily.split(',')[0]))],
      scrollHeight: document.documentElement.scrollHeight,
    }));
    report[key].scripts = [...scripts].filter((s) => /gsap|scroll|lenis|three|lottie|framer|motion|swiper|rive|webflow/i.test(s));
  } catch (e) { report[key] = { error: String(e).slice(0, 200) }; }
  await p.close();
  console.log(key, JSON.stringify(report[key]));
}
await b.close();
fs.writeFileSync('technique.json', JSON.stringify(report, null, 2));
