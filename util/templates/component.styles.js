const { upperFirst } = require("lodash");

module.exports = (componentFileName) => {
    const componentName = upperFirst(componentFileName);
    return {
        content: `
  import styled from "@emotion/styled";
  import { ${componentName} } from "antd";
  
  export const Styled${componentName} = styled(${componentName})\`
  \`;
`,
        extension: `.styles.tsx`,
    };
};
