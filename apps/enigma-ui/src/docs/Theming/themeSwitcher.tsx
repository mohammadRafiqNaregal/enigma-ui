import React, { useState } from "react";
import { useGlobals } from "storybook/manager-api";
import {
    IconButton,
    WithTooltip,
    TooltipLinkList,
} from "storybook/internal/components";
import { ChromaticIcon } from "@storybook/icons";
import { AppTheme } from "./theming.types";

interface IAddonRenderProps {
    active: boolean;
}

export const ThemeSwitcher = ({ active }: Partial<IAddonRenderProps>) => {
    const [{ currentTheme }, updateGlobals] = useGlobals();
    const [selectedTheme, setSelectedTheme] = useState("");

    const updateTheme = (
        theme: AppTheme,
        title: string,
        hideFn: () => void
    ) => {
        updateGlobals({
            currentTheme: theme,
        });
        setSelectedTheme(title);
        hideFn();
    };

    const getItems = (hideFn: () => void) => [
        {
            id: AppTheme.ENIGMA,
            title: "Enigma",
            onClick: () => updateTheme(AppTheme.ENIGMA, "Enigma", hideFn),
            active: currentTheme === AppTheme.ENIGMA,
        },
        {
            id: AppTheme.PB_WEB,
            title: "PB Web",
            onClick: () => updateTheme(AppTheme.PB_WEB, "PB Web", hideFn),
            active: currentTheme === AppTheme.PB_WEB,
        },
        {
            id: AppTheme.GUARDIAN,
            title: "Guardian",
            onClick: () => updateTheme(AppTheme.GUARDIAN, "Guardian", hideFn),
            active: currentTheme === AppTheme.GUARDIAN,
        },
    ];

    const getTooltip = ({ onHide }) => {
        return <TooltipLinkList links={getItems(onHide)} />;
    };

    return (
        <WithTooltip
            placement="bottom"
            trigger="click"
            closeOnOutsideClick
            tooltip={getTooltip}
            closeOnTriggerHidden
        >
            <IconButton
                key="theme-switcher/toolbar"
                active={active}
                title="Theme Switcher"
            >
                <ChromaticIcon />
                <span>{selectedTheme || "Switch Theme"}</span>
            </IconButton>
        </WithTooltip>
    );
};
