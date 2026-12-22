import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import type { Plugin } from 'vite';

const preloadCatalog = (): Plugin => ({
  name: 'preload-catalog',
  apply: 'build',
  transformIndexHtml(html, ctx) {
    const file = Object.keys(ctx.bundle ?? {}).find(f => /catalog-[\w-]+\.json$/.test(f));
    if (!file) return html;
    return [{ tag: 'link', attrs: { rel: 'preload', href: (process.env.VITE_BASE || '/') + file, as: 'fetch', crossorigin: '' }, injectTo: 'head' }];
  },
});

export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react(), tailwindcss(), preloadCatalog()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: { target: 'es2022', assetsInlineLimit: 0 },
  test: { setupFiles: ['tests/setup.ts'] },
});
