import React, { ReactNode } from "react";
import { ThemeProvider } from "@providers/themeProvider";
import { ConsumerTokens } from "@type/tokens";
import { AppTheme } from "./theming.types";
import { APP_THEMES } from "./appThemes";

interface IThemingProps {
    children: ReactNode;
    appTheme: AppTheme;
}

function getThemeTokens(appTheme: AppTheme): ConsumerTokens {
    return APP_THEMES[appTheme] || {};
}

export const Theming = ({ children, appTheme }: IThemingProps) => {
    const tokens = getThemeTokens(appTheme);
    return <ThemeProvider tokens={tokens}>{children}</ThemeProvider>;
};
