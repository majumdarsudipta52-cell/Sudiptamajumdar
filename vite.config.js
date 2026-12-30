import { defineConfig } from 'vite';

export default defineConfig({
  // Relative paths work both locally and on GitHub Pages project sites.
  base: './',
  build: { outDir: 'dist', emptyOutDir: true }
});
