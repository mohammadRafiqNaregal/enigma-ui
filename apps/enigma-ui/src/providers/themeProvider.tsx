import React, { ReactNode } from "react";
import { ConfigProvider, theme as AntdTheme, ThemeConfig } from "antd";
import { ComponentTokens, GlobalTokens } from "@type/tokens";
import { mergeComponentTokens } from "@utils/themeUtils";
import { seedTokens, mapTokens, defaultComponentTokens } from "./tokens";

const { defaultAlgorithm, darkAlgorithm } = AntdTheme;

export interface ThemeProviderProps {
    theme?: "default" | "dark";
    tokens?: Partial<GlobalTokens>;
    componentTokens?: ComponentTokens;
    children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
    theme = "default",
    tokens = {},
    componentTokens = {},
    children,
}) => {
    /**
     * Combine tokens precedence
     * User > Design system > AntD
     *
     * seedTokens, mapTokens are values provided by this design-system based on general PhonePe use case
     * tokens are provided by user of this design system like PhonePe merchant team to modify based on their use case
     */
    const designTokens = {
        ...seedTokens,
        ...mapTokens,
        ...tokens,
    };

    const themeConfig: ThemeConfig = {
        token: designTokens,
        algorithm: theme === "dark" ? darkAlgorithm : defaultAlgorithm,
        components: mergeComponentTokens(
            defaultComponentTokens,
            componentTokens
        ),
    };

    return <ConfigProvider theme={themeConfig}>{children}</ConfigProvider>;
};
