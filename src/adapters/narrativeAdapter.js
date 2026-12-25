import React from 'react';
import { NarrativeStage } from './stages/NarrativeStage';

export const narrativeAdapter = {
  type: 'narrative',
  label: 'Narrative',
  packageName: '',
  optional: false,
  render(props) {
    return React.createElement(NarrativeStage, props);
  },
};
