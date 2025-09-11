import { Preview } from "@storybook/react";
import { withPerformance } from "storybook-addon-performance";
import { AppTheme, Theming } from "../src/docs/Theming";
import React from "react";
import { useGlobals } from "@storybook/preview-api";
import { DocsWrapper } from "./docsWrapper";

const preview: Preview = {
    globalTypes: {
        currentTheme: {
            defaultValue: AppTheme.ENIGMA,
        },
        theme: {
            description: "Global theme for components",
            defaultValue: AppTheme.ENIGMA,
        },
    },
    parameters: {
        actions: { argTypesRegex: "^on[A-Z].*" },
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/,
            },
        },
        docs: {
            container: DocsWrapper,
            toc: {
                headingSelector: "h1, h2, h3, h4",
                disable: false,
            },
        },
        options: {
            storySort: {
                order: ["Change Log", "Guide", "Docs", "Components"],
            },
        },
    },
    decorators: [
        withPerformance,
        (storyFn, { globals }) => {
            const [, updateGlobals] = useGlobals();
            const theme = (globals.theme || AppTheme.ENIGMA) as AppTheme;
            if (theme !== globals.currentTheme) {
                updateGlobals({
                    theme: globals.currentTheme,
                });
            }
            return <Theming appTheme={theme}>{storyFn()}</Theming>;
        },
    ],
};

export default preview;
