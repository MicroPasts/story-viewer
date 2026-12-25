import React from 'react';
import { RtiStage } from './stages/RtiStage';

export const rtiAdapter = {
  type: 'rti',
  label: 'RTI',
  packageName: '@micropasts/rti-viewer',
  optional: true,
  render(props) {
    return React.createElement(RtiStage, props);
  },
};
