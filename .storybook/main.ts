import { StorybookConfig } from "@storybook/react-webpack5";
import TsconfigPathsPlugin from "tsconfig-paths-webpack-plugin";

const config: StorybookConfig = {
    stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],

    addons: [
        "@storybook/addon-links",
        "@storybook/addon-essentials",
        "@storybook/preset-create-react-app",
        "@storybook/addon-interactions",
        "@storybook/addon-a11y",
        "storybook-addon-performance",
    ],
    framework: {
        name: "@storybook/react-webpack5",
        options: {},
    },
    core: {
        disableTelemetry: true,
    },
    staticDirs: ["../assets"],
    docs: {
        autodocs: true,
        defaultName: "Documentation",
    },
    typescript: {
        reactDocgen: "react-docgen-typescript",
        reactDocgenTypescriptOptions: {
            propFilter: () => true, // can apply filters to only allow props from antd and our sourcecode

            // The following 2 options turns string types into string literals
            shouldExtractLiteralValuesFromEnum: true,
            savePropValueAsString: true,
            shouldRemoveUndefinedFromOptional: true,
        },
    },
    webpackFinal: async (config) => {
        if (config.resolve) {
            config.resolve.plugins = [
                ...(config.resolve.plugins || []),
                new TsconfigPathsPlugin({
                    extensions: config.resolve.extensions,
                }),
            ];
        }
        return config;
    },
};
export default config;
