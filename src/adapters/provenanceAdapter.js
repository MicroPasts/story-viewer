import React from 'react';
import { ProvenanceStage } from './stages/ProvenanceStage';

export const provenanceAdapter = {
  type: 'provenance',
  label: 'Provenance',
  packageName: '@micropasts/provenance-timeline',
  optional: true,
  render(props) {
    return React.createElement(ProvenanceStage, props);
  },
};
