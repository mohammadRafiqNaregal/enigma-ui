import { addons, types } from "storybook/manager-api";
import { ThemeSwitcher } from "../src/docs/Theming/themeSwitcher";
import StorybookHeader from "./StorybookHeader";
import { create } from "storybook/theming/create";

const logo = "enigma-logo.png";

const theme = create({
    base: "light",
    brandTitle: "Enigma UI",
    brandUrl: "https://enigma-ui-stage.phonepe.com",
    brandImage: `${window.location.pathname.replace(/\/$/, "")}/${logo}`,
});

addons.setConfig({
    sidebar: {
        filters: {
            patterns: (item) => {
                return !item.tags?.includes("hidden");
            },
        },
    },
    theme,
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
        type: types.TOOL,
        title: "Custom Header",
        render: StorybookHeader,
    });
});
