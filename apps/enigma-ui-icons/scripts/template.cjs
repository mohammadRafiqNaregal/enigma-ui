const template = ({ interfaces, componentName, jsx, exports }, { tpl }) => {
    return tpl`

${interfaces};

import React from 'react';
import { EnigmaIconProps } from '@src/icon.types';

const sizeMap = {
    large: 32,
    medium: 24,
    small: 16
};

const ${componentName} = (props: EnigmaIconProps) => {
  const iconSize = sizeMap[props.size || 'medium'];
  return React.cloneElement(${jsx}, {
    style: {
      display: 'block',
      height: iconSize,
      width: iconSize
    }
  });
};

${exports};
`;
};

module.exports = template;
