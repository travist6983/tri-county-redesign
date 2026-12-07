// Verifies every content.json string, link, phone, email and CTA appears on its built page.
import { chromium } from '../recon/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const c = JSON.parse(fs.readFileSync('content.json', 'utf8'));
const BASE = process.env.BASE || 'http://localhost:5181';
const norm = (s) => s.replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
const P = c.pages;
const expect = {
  '/': { text: [P.home.h1, P.home.secondaryCta.label, P.home.reused.aboutIntro.text, P.home.reused.license.text, P.home.reused.servicesHeading.text, ...P.home.reused.services.items.flatMap((s) => [s.heading, s.blurb]), P.home.organizations.text],
         links: [P.home.secondaryCta.href, ...P.home.reused.services.items.map((s) => s.href)] },
  '/services/': { text: [P.services.h1, ...P.services.portfolio.map((p) => p.title)], links: P.services.portfolio.map((p) => p.href) },
  '/about-us/': { text: [P['about-us'].h1, P['about-us'].intro, P['about-us'].license, P['about-us'].servicesHeading, ...P['about-us'].services.flatMap((s) => [s.heading, s.blurb])], links: P['about-us'].services.map((s) => s.href) },
  '/contact-us/': { text: [P['contact-us'].h1, P['contact-us'].company, ...P['contact-us'].lines, P['contact-us'].email, P['contact-us'].mailingList, P['contact-us'].form.submit, ...P['contact-us'].form.fields.flatMap((f) => [f.placeholder || '', ...(f.options || []).map((o) => o.text)]).filter(Boolean)], links: ['mailto:' + P['contact-us'].email] },
  '/diy-products/': { text: [P['diy-products'].h1, P['diy-products'].lead, P['diy-products'].or, ...P['diy-products'].store, P['diy-products'].shop.label], links: [P['diy-products'].shop.href] },
};
const shared = { text: [c.cta.heading, c.cta.label, ...c.nav.map((n) => n.label), ...c.nav[1].children.map((n) => n.label)], links: [c.cta.href, ...c.nav.map((n) => n.href), ...c.nav[1].children.map((n) => n.live), ...c.footer.social.map((s) => s.href)] };
const banned = ['Select Page', 'Designed by', 'Elegant Themes', 'Powered by WordPress'];
const b = await chromium.launch();
const ctx = await b.newContext({ reducedMotion: 'reduce' });
let fail = 0; const report = [];
for (const [path, exp] of Object.entries(expect)) {
  const p = await ctx.newPage();
  await p.goto(BASE + path, { waitUntil: 'networkidle' });
  const data = await p.evaluate(() => ({
    text: document.body.innerText + ' ' + [...document.querySelectorAll('.sub a')].map((a) => a.textContent).join(' ') + ' ' + [...document.querySelectorAll('input,textarea')].map((e) => e.placeholder).join(' ') + ' ' + [...document.querySelectorAll('option')].map((o) => o.textContent).join(' '),
    links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
    h: [...document.querySelectorAll('h1,h2,h3,h4')].map((h) => h.tagName),
    imgsNoAlt: [...document.querySelectorAll('img:not([alt])')].length,
    forms: [...document.querySelectorAll('form')].map((f) => f.getAttribute('action')),
  }));
  const txt = norm(data.text).toLowerCase();
  const missing = [...exp.text, ...shared.text].filter((s) => !txt.includes(norm(s).toLowerCase()));
  const missingLinks = [...exp.links, ...shared.links].filter((l) => !data.links.includes(l));
  const bannedFound = banned.filter((s) => data.text.includes(s));
  const h1s = data.h.filter((h) => h === 'H1').length;
  const ok = !missing.length && !missingLinks.length && !bannedFound.length && h1s === 1;
  if (!ok) fail++;
  report.push({ path, ok, checkedStrings: exp.text.length + shared.text.length, checkedLinks: exp.links.length + shared.links.length, missing, missingLinks, bannedFound, h1s, imgsNoAlt: data.imgsNoAlt, formActions: data.forms });
  await p.close();
}
await b.close();
fs.writeFileSync('qa/content-check.json', JSON.stringify(report, null, 2));
for (const r of report) console.log(r.ok ? 'PASS' : 'FAIL', r.path, `strings=${r.checkedStrings} links=${r.checkedLinks}`, r.missing.length ? 'MISSING ' + JSON.stringify(r.missing) : '', r.missingLinks.length ? 'MISSINGLINKS ' + JSON.stringify(r.missingLinks) : '', r.bannedFound.join(','));
process.exit(fail ? 1 : 0);
