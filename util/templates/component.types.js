module.exports = (componentName) => ({
    content: `
  import { ${componentName}Props as antd${componentName}Props } from "antd";

export interface ${componentName}Props extends antd${componentName}Props {
  // Add any additional props
}
`,
    extension: `.types.ts`,
});
