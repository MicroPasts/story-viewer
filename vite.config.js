import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

const OPTIONAL_MICROPASTS_PEERS = [
  '@micropasts/iiif-viewer',
  '@micropasts/iiif-manifest-summary',
  '@micropasts/glb-model-viewer',
  '@micropasts/glb-model-viewer/web-component',
  '@micropasts/linked-art-viewer',
  '@micropasts/linked-art-viewer/web-component',
  '@micropasts/provenance-timeline',
  '@micropasts/provenance-timeline/web-component',
  '@micropasts/dicom-viewer',
  '@micropasts/dicom-viewer/web-component',
  '@micropasts/rti-viewer',
  '@micropasts/rti-viewer/web-component',
  '@micropasts/chrono-manifest',
  '@micropasts/chrono-manifest/web-component',
  '@micropasts/splat-viewer',
];

export default defineConfig(({ mode }) => ({
  plugins: [react({ include: /\.[jt]sx?$/ })],
  define:
    mode === 'test'
      ? undefined
      : {
          'process.env.NODE_ENV': JSON.stringify('production'),
        },
  test: {
    include: ['tests/**/*.test.{js,jsx}'],
  },
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.js'),
      name: 'MicroPastsStoryViewer',
      formats: ['es', 'umd'],
      fileName: (format) => (format === 'es' ? 'story-viewer.js' : 'story-viewer.umd.cjs'),
    },
    rollupOptions: {
      external: [
        'react',
        'react-dom',
        'react-dom/client',
        'react/jsx-runtime',
        ...OPTIONAL_MICROPASTS_PEERS,
      ],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          'react-dom/client': 'ReactDOM',
          'react/jsx-runtime': 'ReactJSXRuntime',
          '@micropasts/iiif-viewer': 'MicroPastsIIIFViewer',
          '@micropasts/iiif-manifest-summary': 'MicroPastsIIIFManifestSummary',
          '@micropasts/glb-model-viewer': 'MicroPastsGlbViewer',
          '@micropasts/linked-art-viewer': 'MicroPastsLinkedArtViewer',
          '@micropasts/provenance-timeline': 'MicroPastsProvenanceTimeline',
          '@micropasts/dicom-viewer': 'MicroPastsDicomViewer',
          '@micropasts/rti-viewer': 'MicroPastsRtiViewer',
        },
      },
    },
    sourcemap: true,
    emptyOutDir: true,
  },
}));
