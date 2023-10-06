module.exports = (componentName) => ({
    content: `
import React, { forwardRef } from "react";
import { Styled${componentName} } from "./${componentName}.styles";
import {  ${componentName}Props } from "./${componentName}.types";

export const ${componentName} =
  // TODO: Update _HTMLElement with appropriate ref type (hover over ref to know the type)
  forwardRef<_HTMLElement, ${componentName}Props>(({ ...rest }, ref) => {
    return (
      <Styled${componentName} ref={ref} {...rest}></Styled${componentName}>
    );
  });

  ${componentName}.displayName = "${componentName}";
`,
    extension: `.tsx`,
});
