// ThemeWrapper.tsx
import { ThemeProvider as EmotionThemeProvider } from "@emotion/react";
import React, { ReactNode } from "react";
import { defaultTheme } from "../themes/default";
import { Theme } from "../types/theme";

// ThemeProvider component
interface ThemeProviderProps {
  theme?: Theme;
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  theme = defaultTheme,
  children,
}) => <EmotionThemeProvider theme={theme}>{children}</EmotionThemeProvider>;
