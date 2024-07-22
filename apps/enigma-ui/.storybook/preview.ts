import { Preview } from "@storybook/react";
import { withPerformance } from "storybook-addon-performance";

const preview: Preview = {
    parameters: {
        actions: { argTypesRegex: "^on[A-Z].*" },
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/,
            },
        },
    },
    decorators: [withPerformance],
};

export default preview;
