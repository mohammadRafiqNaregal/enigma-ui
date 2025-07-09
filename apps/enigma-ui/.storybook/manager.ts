import { addons, types } from "@storybook/manager-api";
import { ThemeSwitcher } from "../src/docs/Theming/themeSwitcher";
import StorybookHeader from "./StorybookHeader";

addons.setConfig({
    sidebar: {
        filters: {
            patterns: (item) => {
                return !item.tags?.includes("hidden");
            },
        },
    },
});

addons.register("theme-switcher", () => {
    addons.add("theme-switcher/toolbar", {
        type: types.TOOL,
        title: "Theme Switcher",
        render: ThemeSwitcher,
    });
});

addons.register("custom-header", () => {
    addons.add("custom-header/sidebar", {
        type: types.experimental_SIDEBAR_TOP,
        render: StorybookHeader,
    });
});
