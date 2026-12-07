import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { render } from './scripts/render.mjs';
import { execFileSync } from 'node:child_process';

// Fresh process each time so edits to partials.mjs/art.mjs (static imports) are picked up.
const renderFresh = () => execFileSync(process.execPath, [resolve('scripts/render.mjs')], { stdio: 'inherit' });

// Re-render HTML from content.json + templates whenever either changes.
const renderPlugin = () => ({
  name: 'render-content',
  async buildStart() { await render(); },
  configureServer(server) {
    server.watcher.add([resolve('content.json'), resolve('templates')]);
    server.watcher.on('change', async (f) => {
      if (f.endsWith('content.json') || f.includes('/templates/')) { renderFresh(); server.ws.send({ type: 'full-reload' }); }
    });
  },
});

export default defineConfig({
  root: 'src',
  publicDir: 'public',
  plugins: [renderPlugin()],
  server: { port: 5180, open: false },
  preview: { port: 5181 },
  build: {
    outDir: '../dist', emptyOutDir: true,
    rollupOptions: {
      input: {
        home: resolve('src/index.html'),
        services: resolve('src/services/index.html'),
        about: resolve('src/about-us/index.html'),
        contact: resolve('src/contact-us/index.html'),
        diy: resolve('src/diy-products/index.html'),
      },
    },
  },
});
