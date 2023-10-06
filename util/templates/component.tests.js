const { kebabCase } = require("lodash");

module.exports = (componentName) => ({
    content: `import { render, screen } from "@testing-library/react";
  import React from "react";
  import { ThemeProvider } from "@providers/themeProvider";
  import { ${componentName} } from "../${componentName}";
  
  test("renders ${componentName}", () => {
    render(
      <ThemeProvider>
        <${componentName} data-testid="${kebabCase(componentName)}" />
      </ThemeProvider>
    );
    const ${componentName}Element = screen.getByTestId("${kebabCase(
        componentName
    )}");
    expect(${componentName}Element).toBeInTheDocument();
  });
  

`,
    extension: `.tests.tsx`,
});
