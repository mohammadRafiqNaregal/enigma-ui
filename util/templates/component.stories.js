const { upperFirst } = require("lodash");

module.exports = (componentFileName) => {
    const componentName = upperFirst(componentFileName);
    return {
        content: `
  import type { Meta, StoryObj } from "@storybook/react";
  import React from "react";
  import { ThemeProvider } from "@providers/themeProvider";
  import { ${componentName} } from "./${componentFileName}";
  
  const meta: Meta<typeof ${componentName}> = {
    title: "${componentName}",
    component: ${componentName},
  };
  
  export default meta;
  type Story = StoryObj<typeof ${componentName}>;
  
  export const Primary: Story = {
    render: () => (
      <ThemeProvider>
        <${componentName}></${componentName}>
      </ThemeProvider>
    ),
  };
  
`,
        extension: `.stories.tsx`,
    };
};
