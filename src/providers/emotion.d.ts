import "@emotion/react";
declare module "@emotion/react" {
  export interface Theme {
    colors: {
      primary: string;
      secondary: string;
      background: string;
    };
    typography: {
      fontFamily: string;
      fontSize: string;
    };
    spacing: {
      unit: string;
    };
  }
}
