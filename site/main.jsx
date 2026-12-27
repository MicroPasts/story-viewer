import React from 'react';
import { createRoot } from 'react-dom/client';
import { registerPackageLoader } from '@micropasts/story-viewer';

// Register installed @micropasts/* web components & loaders for the demo site
import '@micropasts/iiif-viewer/style.css';
import splatStyles from '@micropasts/splat-viewer/styles.css?raw';
import '@micropasts/glb-model-viewer/web-component';
import '@micropasts/linked-art-viewer/web-component';
import '@micropasts/provenance-timeline/web-component';
import '@micropasts/chrono-manifest/web-component';

registerPackageLoader('@micropasts/iiif-viewer', () => import('@micropasts/iiif-viewer'));
registerPackageLoader('@micropasts/splat-viewer', async () => {
  const mod = await import('@micropasts/splat-viewer');
  return { ...mod, __styles: splatStyles };
});

import App from './App';
import './index.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
