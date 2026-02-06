import { AppTheme } from "../src/docs/Theming";
import { DocsWrapper } from "./docsWrapper";
import { Preview } from "@storybook/react-vite";
import { sourceAddonLinks } from "./addons/sourceLinkAddon";
import { withTheme } from "./addons/withTheme";

const preview: Preview = {
    tags: ["autodocs"],
    initialGlobals: {
        currentTheme: AppTheme.ENIGMA,
        theme: AppTheme.ENIGMA,
    },
    globalTypes: {
        currentTheme: {},
        theme: {
            description: "Global theme for components",
        },
    },
    parameters: {
        a11y: {
            config: {},
            options: {},
        },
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
        sourceLink: {
            links: sourceAddonLinks,
        },
    },
    decorators: [withTheme],
};

export default preview;
