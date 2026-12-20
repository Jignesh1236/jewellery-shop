import { defineConfig } from 'vite';
import { fileURLToPath, URL } from 'node:url';
import { copyFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

/**
 * GitHub Pages needs two extra files in the build output:
 * - `.nojekyll` so folders starting with `_` are served
 * - `404.html` = a copy of `index.html` so deep links fall back to the SPA router
 */
function ghPagesFallback() {
  let outDir = 'dist';
  return {
    name: 'gh-pages-fallback',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const indexFile = resolve(outDir, 'index.html');
      if (!existsSync(indexFile)) return;
      copyFileSync(indexFile, resolve(outDir, '404.html'));
      writeFileSync(resolve(outDir, '.nojekyll'), '');
    },
  };
}

export default defineConfig(({ command }) => ({
  // Production is a GitHub Pages project site: https://<user>.github.io/jewellery-shop/
  // Dev keeps the root path so http://localhost:5173/ works as usual.
  base: command === 'build' ? '/jewellery-shop/' : '/',
  plugins: [ghPagesFallback()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@pages': fileURLToPath(new URL('./pages', import.meta.url)),
    },
  },
}));
