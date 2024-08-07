const template = (
    { imports, interfaces, componentName, props, jsx, exports },
    { tpl }
) => {
    return tpl`

${interfaces};

import React from 'react';
import { EnigmaIconProps } from '@src/icon.types';

const sizeMap = {
    large: 32,
    medium: 24,
    small: 16
};

const ${componentName} = (props: EnigmaIconProps) => (
  ${jsx}
);

${exports};
`;
};

module.exports = template;
