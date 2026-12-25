import React from 'react';
import { ChronoStage } from './stages/ChronoStage';

export const chronoAdapter = {
  type: 'chrono',
  label: 'Chrono Map',
  packageName: '@micropasts/chrono-manifest',
  optional: true,
  render(props) {
    return React.createElement(ChronoStage, props);
  },
};
