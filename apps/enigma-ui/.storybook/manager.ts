import { addons, types } from "@storybook/manager-api";
import { ThemeSwitcher } from "../src/components/theming/themeSwitcher";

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
