import { ThemeConfig } from "antd";
import { AliasToken } from "antd/es/theme/internal";

export type ComponentTokens = ThemeConfig["components"] & {
    // TODO: remove this once custom tokens are added, added for avoiding sonar issue
    Tabs?: {
        colorBorder?: string;
    };
    Select?: {
        colorBgFillSubtle?: string;
    };
    Button?: {
        colorTextPrimary?: string;
        colorFillPrimaryHover?: string;
        colorFillHover?: string;
        colorBorder?: string;
        colorText?: string;
        colorFillDisabled?: string;
        colorTextDisabled?: string;
    };
    Chips?: {
        colorBorder?: string;
        colorText?: string;
        colorTextFgDisabled?: string;
        colorBorderPrimaryBold?: string;
        colorBgFillPrimarySubtler?: string;
        colorBorderDisabled?: string;
        colorBgFillDisabled?: string;
    };
    Alert?: {
        colorWarningIcon?: string;
        colorSuccessIcon?: string;
        colorErrorIcon?: string;
        colorInfoIcon?: string;
    };
};

export type GlobalTokens = AliasToken & {
    // TODO: remove this once custom tokens are added, added for avoiding sonar issue
    colorPrimaryBg?: string;
};

export type EnigmaTokens = GlobalTokens & ComponentTokens;
