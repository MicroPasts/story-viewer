import React from 'react';
import { GlbStage } from './stages/GlbStage';

export const glbAdapter = {
  type: 'glb',
  label: '3D Model',
  packageName: '@micropasts/glb-model-viewer',
  optional: true,
  render(props) {
    return React.createElement(GlbStage, props);
  },
};
