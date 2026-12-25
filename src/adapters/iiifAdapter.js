import React from 'react';
import { IIIFStage } from './stages/IIIFStage';

export const iiifAdapter = {
  type: 'iiif',
  label: 'IIIF',
  packageName: '@micropasts/iiif-viewer',
  optional: true,
  render(props) {
    return React.createElement(IIIFStage, props);
  },
};
