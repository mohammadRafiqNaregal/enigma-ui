import React from "react";
import { AppTheme, Theming } from "../../src/docs/Theming";
import { useGlobals } from "storybook/preview-api";

/**
 * Storybook decorator to provide theming context and sync global theme state.
 */
export const withTheme = (storyFn: any, { globals }: any) => {
    const [, updateGlobals] = useGlobals();
    const theme = (globals.theme || AppTheme.ENIGMA) as AppTheme;
    if (theme !== globals.currentTheme) {
        updateGlobals({
            theme: globals.currentTheme,
        });
    }
    return <Theming appTheme={theme}>{storyFn()}</Theming>;
};
