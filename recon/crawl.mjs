// Crawls the in-scope pages of the live site and extracts copy, links, images,
// forms, computed colors/fonts, and screenshots.
import { chromium } from 'playwright';
import fs from 'node:fs';

const BASE = 'https://www.tricountyaquatics.com';
const PAGES = [
  { key: 'home', path: '/' },
  { key: 'services', path: '/services/' },
  { key: 'about-us', path: '/about-us/' },
  { key: 'contact-us', path: '/contact-us/' },
  { key: 'diy-products', path: '/diy-products/' },
  { key: 'customer-portal', path: '/customer-portal/' },
];
fs.mkdirSync('shots', { recursive: true });

const browser = await chromium.launch();
const out = { site: BASE, crawledAt: new Date().toISOString(), pages: {} };
const colors = {}, fonts = {};

for (const pg of PAGES) {
  for (const width of [1440, 390]) {
    const ctx = await browser.newContext({ viewport: { width, height: width === 390 ? 844 : 900 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    await page.goto(BASE + pg.path, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(800);
    await page.screenshot({ path: `shots/${pg.key}-${width}.png`, fullPage: true });
    if (width === 1440) {
      const data = await page.evaluate(() => {
        const txt = (el) => (el.innerText || '').replace(/\s+\n/g, '\n').trim();
        const abs = (h) => { try { return new URL(h, location.href).href; } catch { return h; } };
        const nav = [...document.querySelectorAll('#top-menu > li')].map((li) => {
          const a = li.querySelector(':scope > a');
          return {
            label: a.innerText.trim(), href: abs(a.getAttribute('href')),
            children: [...li.querySelectorAll(':scope > ul > li > a')].map((c) => ({ label: c.innerText.trim(), href: abs(c.getAttribute('href')) })),
          };
        });
        const logo = document.querySelector('#logo');
        const main = document.querySelector('#main-content') || document.body;
        const sections = [...main.querySelectorAll('.et_pb_section')].map((sec, si) => {
          const blocks = [];
          const walker = sec.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li,a.et_pb_button,img,form,iframe,.et_pb_text_inner > div:not(:has(*))');
          walker.forEach((el) => {
            const tag = el.tagName.toLowerCase();
            if (tag === 'img') blocks.push({ type: 'img', src: abs(el.getAttribute('src')), alt: el.getAttribute('alt') || '', w: el.naturalWidth, h: el.naturalHeight });
            else if (tag === 'iframe') blocks.push({ type: 'iframe', src: el.src });
            else if (tag === 'form') blocks.push({ type: 'form', id: el.id, action: el.getAttribute('action') });
            else if (tag === 'a') blocks.push({ type: 'button', text: txt(el), href: abs(el.getAttribute('href')) });
            else if (el.closest('form')) return;
            else {
              if (tag === 'p' && el.closest('li')) return;
              const t = txt(el); if (!t) return;
              const links = [...el.querySelectorAll('a')].map((a) => ({ text: a.innerText.trim(), href: abs(a.getAttribute('href')) }));
              blocks.push({ type: tag, text: t, html: el.innerHTML.trim(), ...(links.length ? { links } : {}) });
            }
          });
          return { index: si, classes: sec.className, bg: getComputedStyle(sec).backgroundImage, bgColor: getComputedStyle(sec).backgroundColor, blocks };
        });
        const forms = [...document.querySelectorAll('form')].filter((f) => !f.closest('#et_search_outer')).map((f) => ({
          id: f.id, action: f.getAttribute('action'), method: f.method,
          fields: [...f.querySelectorAll('input,select,textarea,button')].filter((e) => e.type !== 'hidden').map((e) => ({
            tag: e.tagName.toLowerCase(), type: e.type, name: e.name, id: e.id, placeholder: e.placeholder || '', required: e.required || e.dataset.requiredMark === 'required',
            label: (e.id && document.querySelector(`label[for="${e.id}"]`)?.innerText.trim()) || '',
            text: e.tagName === 'BUTTON' ? e.innerText.trim() : undefined,
            options: e.tagName === 'SELECT' ? [...e.options].map((o) => ({ value: o.value, text: o.text })) : undefined,
          })),
        }));
        const footer = document.querySelector('#main-footer');
        const footerData = footer ? {
          text: txt(footer),
          links: [...footer.querySelectorAll('a')].map((a) => ({ text: a.innerText.trim(), title: a.title, cls: a.className, href: a.getAttribute('href') })),
        } : null;
        const meta = {
          title: document.title,
          description: document.querySelector('meta[name=description]')?.content || '',
          og: Object.fromEntries([...document.querySelectorAll('meta[property^="og:"],meta[property^="article:"]')].map((m) => [m.getAttribute('property'), m.content])),
        };
        const headerText = txt(document.querySelector('#main-header') || document.body).slice(0, 400);
        const topHeader = document.querySelector('#top-header') ? txt(document.querySelector('#top-header')) : '';
        // computed style survey
        const cs = { colors: {}, fonts: {} };
        document.querySelectorAll('body *').forEach((el) => {
          const s = getComputedStyle(el);
          if (el.offsetParent === null && s.position !== 'fixed') return;
          for (const p of ['color', 'backgroundColor', 'borderTopColor']) {
            const v = s[p]; if (v && v !== 'rgba(0, 0, 0, 0)') cs.colors[`${p}|${v}`] = (cs.colors[`${p}|${v}`] || 0) + 1;
          }
          if ((el.innerText || '').trim() && el.children.length === 0) {
            const k = `${s.fontFamily}|${s.fontWeight}|${s.fontSize}|${el.tagName}`;
            cs.fonts[k] = (cs.fonts[k] || 0) + 1;
          }
        });
        return { meta, nav, logo: logo ? { src: abs(logo.getAttribute('src')), alt: logo.alt, w: logo.naturalWidth, h: logo.naturalHeight } : null, topHeader, headerText, sections, forms, footer: footerData, cs };
      });
      for (const [k, v] of Object.entries(data.cs.colors)) colors[k] = (colors[k] || 0) + v;
      for (const [k, v] of Object.entries(data.cs.fonts)) fonts[k] = (fonts[k] || 0) + v;
      delete data.cs;
      out.pages[pg.key] = { url: BASE + pg.path, ...data };
    }
    await ctx.close();
  }
  console.log('done', pg.key);
}
await browser.close();
fs.writeFileSync('crawl.json', JSON.stringify(out, null, 2));
fs.writeFileSync('styles.json', JSON.stringify({ colors: Object.entries(colors).sort((a, b) => b[1] - a[1]), fonts: Object.entries(fonts).sort((a, b) => b[1] - a[1]) }, null, 2));
