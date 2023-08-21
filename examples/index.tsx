import React from "react";
import ReactDOM from "react-dom/client";
import { Button } from "../src/components/button";
import { ThemeProvider } from "../src/providers/themeProvider";
import { defaultTheme } from "../src/themes/default";
const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

root.render(
  <React.StrictMode>
    <ThemeProvider theme={defaultTheme}>
      <Button
        disabled={false}
        onClick={(e) => {
          console.log("clicked");
        }}
      >
        Click
      </Button>
    </ThemeProvider>
  </React.StrictMode>
);
