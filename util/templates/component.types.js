module.exports = (componentName) => ({
    content: `
  import { ${componentName}Props as Antd${componentName}Props } from "antd";

export interface ${componentName}Props extends Antd${componentName}Props {
  // Add any additional props
}
`,
    extension: `.types.ts`,
});
