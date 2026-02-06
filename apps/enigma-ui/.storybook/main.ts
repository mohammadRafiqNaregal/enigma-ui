import { StorybookConfig } from "@storybook/react-vite";
import { mergeConfig } from "vite";
import svgr from "vite-plugin-svgr";
import tsconfigPaths from "vite-tsconfig-paths";

const config: StorybookConfig = {
    stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],

    addons: [
        "@storybook/addon-links",
        "@storybook/addon-docs",
        {
            name: "@storybook/addon-a11y",
            options: {},
        },
        "storybook-addon-source-link",
    ],
    framework: {
        name: "@storybook/react-vite",
        options: {},
    },
    core: {
        disableTelemetry: true,
    },
    staticDirs: ["../assets"],
    docs: {
        defaultName: "Documentation",
    },
    typescript: {
        reactDocgen: "react-docgen-typescript",
        reactDocgenTypescriptOptions: {
            shouldExtractLiteralValuesFromEnum: true,
            shouldRemoveUndefinedFromOptional: true,
            savePropValueAsString: true,
            skipChildrenPropWithoutDoc: false,
            // Include props from node_modules (e.g., antd)
            compilerOptions: {
                allowSyntheticDefaultImports: true,
                esModuleInterop: true,
            },
            propFilter: (prop) => {
                // Filter out inherited DOM/HTML props
                if (
                    prop?.parent?.name &&
                    /(DOMAttributes|AriaAttributes|HTMLAttributes)/g.test(
                        prop.parent.name
                    )
                ) {
                    return false;
                }

                return true;
            },
        },
    },
    viteFinal: async (config) => {
        return mergeConfig(config, {
            plugins: [
                tsconfigPaths(),
                svgr({
                    svgrOptions: {
                        svgoConfig: {
                            plugins: [
                                {
                                    name: "preset-default",
                                    params: {
                                        overrides: {
                                            removeViewBox: false,
                                        },
                                    },
                                },
                            ],
                        } as Record<string, unknown>,
                        exportType: "named",
                    },
                    include: "**/*.svg",
                }),
            ],
            define: {
                "process.env": process.env,
            },
            optimizeDeps: {
                include: ["antd"],
            },
        });
    },
};
export default config;
