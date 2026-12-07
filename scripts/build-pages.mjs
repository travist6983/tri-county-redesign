// Build for GitHub Pages under a sub-path (e.g. /tri-county-redesign/).
// Vite prefixes its own bundles; this rewrites the hand-written root-absolute links and
// image paths in the rendered HTML, and marks the demo noindex so it never competes
// with the client's live site in search.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const base = process.argv[2] || '/tri-county-redesign/';
execFileSync('npx', ['vite', 'build', `--base=${base}`], { stdio: 'inherit' });

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const pre = base.replace(/\/$/, '');
for (const f of walk('dist').filter((f) => f.endsWith('.html'))) {
  let h = fs.readFileSync(f, 'utf8');
  h = h.replace(/(href|src|srcset)="\/(?!\/)/g, (m, a) => (m.startsWith(`${a}="${base}`) ? m : `${a}="${pre}/`));
  h = h.replace(/, \/assets\//g, `, ${pre}/assets/`);
  h = h.replace(new RegExp(`(href|src|srcset)="${pre}${pre}/`, 'g'), `$1="${pre}/`);
  if (!h.includes('name="robots"')) h = h.replace('<head>', '<head>\n  <meta name="robots" content="noindex, nofollow">');
  fs.writeFileSync(f, h);
}
fs.writeFileSync('dist/.nojekyll', '');
fs.writeFileSync('dist/robots.txt', 'User-agent: *\nDisallow: /\n');
console.log('pages build ready for', base);
