import { baseTokens } from "@constants/tokens";
import { AppTheme } from "./theming.types";
import { pbWebTokens } from "./pbWebTokens";
import { guardianTokens } from "./guardianTokens";

export const APP_THEMES = {
    [AppTheme.PB_WEB]: { ...pbWebTokens },
    [AppTheme.GUARDIAN]: { ...guardianTokens },
    [AppTheme.ENIGMA]: { ...baseTokens },
};
