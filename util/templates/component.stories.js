module.exports = (componentName) => ({
    content: `
  import type { Meta, StoryObj } from "@storybook/react";
  import React from "react";
  import { ThemeProvider } from "../../providers/themeProvider";
  import { ${componentName} } from "./${
      componentName.charAt(0).toLowerCase() + componentName.slice(1)
  }";
  
  const meta: Meta<typeof ${componentName}> = {
    component: ${componentName},
  };
  
  export default meta;
  type Story = StoryObj<typeof ${componentName}>;
  
  export const Primary: Story = {
    render: () => (
      <ThemeProvider>
        <${componentName}
        >
          Children
        </${componentName}>
      </ThemeProvider>
    ),
  };
  
`,
    extension: `.stories.tsx`,
});
