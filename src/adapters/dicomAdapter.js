import React from 'react';
import { DicomStage } from './stages/DicomStage';

export const dicomAdapter = {
  type: 'dicom',
  label: 'DICOM CT',
  packageName: '@micropasts/dicom-viewer',
  optional: true,
  render(props) {
    return React.createElement(DicomStage, props);
  },
};
