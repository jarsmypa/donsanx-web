import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://donsanx.me',
  output: 'static',
  build: { inlineStylesheets: 'auto' },
  vite: {
    optimizeDeps: { noDiscovery: true },
    build: { cssMinify: true },
  },
});
