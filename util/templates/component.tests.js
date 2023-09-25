module.exports = (componentName) => ({
    content: `import { fireEvent, render, screen } from "@testing-library/react";
  import React from "react";
  import { ThemeProvider } from "../../providers/themeProvider";
  import { defaultTheme } from "../../themes/default";
  import { ${componentName} } from "./${
      componentName.charAt(0).toLowerCase() + componentName.slice(1)
  }";
  
  test("renders ${componentName} with Click", () => {
    render(
      <ThemeProvider theme={defaultTheme}>
        <${componentName}
          onClick={(e) => {
            console.log("clicked");
          }}
        >
          Click
        </${componentName}>
      </ThemeProvider>
    );
    const ${componentName}Element = screen.getByText("Click");
    expect(${componentName}Element).toBeInTheDocument();
  });
  

`,
    extension: `.tests.tsx`,
});
