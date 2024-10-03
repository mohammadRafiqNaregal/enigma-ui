import { StorybookConfig } from "@storybook/react-webpack5";
import TsconfigPathsPlugin from "tsconfig-paths-webpack-plugin";
import SvgoConfig from "../../../svgo.config";

const config: StorybookConfig = {
    stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],

    addons: [
        "@storybook/addon-links",
        {
            name: "@storybook/addon-essentials",
            options: {
                actions: false,
            },
        },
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
            propFilter: (props) => {
                if (
                    props?.parent?.name &&
                    /(DOMAttributes|AriaAttributes|HTMLAttributes)/g.test(
                        props.parent.name
                    )
                ) {
                    return false;
                }
                return true;
            }, // can apply filters to only allow props from antd and our sourcecode

            // The following 2 options turns string types into string literals
            shouldExtractLiteralValuesFromEnum: true,
            savePropValueAsString: true,
            shouldRemoveUndefinedFromOptional: true,
        },
    },
    webpackFinal: async (config) => {
        if (config.resolve) {
            config.resolve.plugins = [
                // @ts-ignore
                ...(config.resolve.plugins || []),
                // @ts-ignore
                new TsconfigPathsPlugin({
                    extensions: config.resolve.extensions,
                }),
            ];
        }

        // add svgr loader for svgs
        config?.module?.rules?.push({
            test: /\.svg$/i,
            issuer: /\.tsx?$/,
            use: [
                {
                    loader: "@svgr/webpack",
                    options: {
                        svgoConfig: { ...SvgoConfig },
                    },
                },
                "url-loader",
            ],
        });

        return config;
    },
};
export default config;
