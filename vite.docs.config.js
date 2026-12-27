import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react({ include: /\.[jt]sx?$/ })],
  root: resolve(__dirname, 'site'),
  base: './',
  optimizeDeps: {
    include: ['three', '@sparkjsdev/spark', '@micropasts/splat-viewer'],
  },
  build: {
    outDir: resolve(__dirname, 'docs'),
    emptyOutDir: true,
    sourcemap: false,
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'site/index.html'),
        demo: resolve(__dirname, 'site/demo.html'),
        docs: resolve(__dirname, 'site/docs.html'),
      },
    },
  },
  resolve: {
    dedupe: ['react', 'react-dom', 'three'],
    alias: {
      '@micropasts/story-viewer': resolve(__dirname, 'src/index.js'),
      '@micropasts/rti-viewer': resolve(__dirname, '../rti-viewer/dist/rti-viewer.js'),
      '@micropasts/dicom-viewer': resolve(__dirname, '../dicom-viewer/dist/dicom-viewer.js'),
    },
  },
});
