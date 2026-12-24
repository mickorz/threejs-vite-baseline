import { defineConfig } from 'vite';
export default defineConfig({
  base: '/',
  build: {
    // Preserve readability of the legacy bundle wherever possible.
    minify: false,
    sourcemap: true,
    emptyOutDir: true,
    assetsInlineLimit: 0,
  },
  server: { host: '127.0.0.1', port: 5181, strictPort: true },
  preview: { host: '127.0.0.1', port: 4373, strictPort: true },
});
