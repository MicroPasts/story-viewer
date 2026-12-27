import React from 'react';
import { SplatStage } from './stages/SplatStage';

export const splatAdapter = {
  type: 'splat',
  label: 'Splat 3D',
  packageName: '@micropasts/splat-viewer',
  optional: true,
  render(props) {
    return React.createElement(SplatStage, props);
  },
};
