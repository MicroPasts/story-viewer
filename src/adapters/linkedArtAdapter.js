import React from 'react';
import { LinkedArtStage } from './stages/LinkedArtStage';

export const linkedArtAdapter = {
  type: 'linked-art',
  label: 'Linked Art',
  packageName: '@micropasts/linked-art-viewer',
  optional: true,
  render(props) {
    return React.createElement(LinkedArtStage, props);
  },
};
