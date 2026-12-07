// Usage: node qa/sheet.mjs <glob-prefix> <cols> <out>
import { chromium } from '../recon/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const [, , prefix, cols = '4', out = 'sheet.png', width = '2400'] = process.argv;
const files = fs.readdirSync('qa/shots').filter((f) => f.startsWith(prefix)).sort();
const html = `<body style="margin:0;display:grid;grid-template-columns:repeat(${cols},1fr);gap:6px;background:#888">${files.map((f) => `<div style="position:relative"><img src="file://${process.cwd()}/qa/shots/${f}" style="width:100%;display:block"><span style="position:absolute;top:4px;left:4px;background:#000;color:#fff;font:14px sans-serif;padding:2px 6px">${f}</span></div>`).join('')}</body>`;
fs.writeFileSync('/private/tmp/claude-501/s/638304451107/scratchpad/sheet.html', html);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +width, height: 800 } });
await p.goto('file:///private/tmp/claude-501/s/638304451107/scratchpad/sheet.html'); await p.waitForTimeout(400);
await p.screenshot({ path: out, fullPage: true }); await b.close();
