module.exports = (componentName) => ({
    content: `
  import styled from "@emotion/styled";
  import { ${componentName} } from "antd";
  
  export const Styled${componentName} = styled(${componentName})\`
  \`;
`,
    extension: `.styles.tsx`,
});
