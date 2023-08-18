import React from "react";
import ReactDOM from "react-dom/client";
import { Button } from "../src/components/button/button";
import { ThemeProvider } from "../src/providers/themeProvider";
import reportWebVitals from "../src/reportWebVitals";
import { defaultTheme } from "../src/themes/default";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
console.log("msd");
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

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
