import React from 'react';
import { CompareStage } from './stages/CompareStage';

export const compareAdapter = {
  type: 'compare',
  label: 'Compare',
  packageName: '',
  optional: false,
  render(props) {
    return React.createElement(CompareStage, props);
  },
};
