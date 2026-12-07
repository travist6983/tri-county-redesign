// Renders the five in-scope pages from content.json into src/ (Vite root).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export async function render() {
  const bust = `?t=${Date.now()}`;
  const pages = await import(path.join(root, 'templates/pages.mjs') + bust);
  const c = JSON.parse(fs.readFileSync(path.join(root, 'content.json'), 'utf8'));
  const out = { 'index.html': pages.home(c), 'services/index.html': pages.services(c), 'about-us/index.html': pages.about(c), 'contact-us/index.html': pages.contact(c), 'diy-products/index.html': pages.diy(c) };
  for (const [rel, html] of Object.entries(out)) {
    const f = path.join(root, 'src', rel);
    fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, html);
  }
  return Object.keys(out);
}
if (process.argv[1] === fileURLToPath(import.meta.url)) console.log('rendered', (await render()).join(', '));
