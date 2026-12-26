import React from 'react';
import { ImageStage } from './stages/ImageStage';

export const imageAdapter = {
  type: 'image',
  label: 'Image',
  packageName: '',
  optional: false,
  render(props) {
    return React.createElement(ImageStage, props);
  },
};
