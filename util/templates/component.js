module.exports = (componentName) => ({
  content: `
  import { useTheme } from "@emotion/react";
import React from "react";
import { Styled${componentName} } from "./${
    componentName.charAt(0).toLowerCase() + componentName.slice(1)
  }.styles";
import {  ${componentName}Props } from "./${
    componentName.charAt(0).toLowerCase() + componentName.slice(1)
  }.types";

export const ${componentName} : React.FC<${componentName}Props>=
  ({ children, ...rest }, ref) => {
    const theme = useTheme();
    return (
      <Styled${componentName} theme={theme} ref={ref} {...rest}>
        {children}
      </Styled${componentName}>
    );
  }

`,
  extension: `.tsx`,
});
