import { ThemeProvider as EmotionThemeProvider, Theme } from "@emotion/react";
import React, { ReactNode } from "react";
import { defaultTheme } from "../themes/default";

// ThemeProvider component
interface ThemeProviderProps {
  theme?: Theme;
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  theme = defaultTheme,
  children,
}) => <EmotionThemeProvider theme={theme}>{children}</EmotionThemeProvider>;
