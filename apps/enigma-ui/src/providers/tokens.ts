import { theme } from "antd";
import { MapToken } from "antd/es/theme/interface";
import { ComponentTokens } from "@type/tokens";
const { defaultSeed: seedTokens } = theme;

/**
 * Note:
 * seedToken is base
 * mapToken extends seedToken
 * aliasToken extends mapToken
 * see definitions: https://github.com/ant-design/ant-design/blob/master/components/theme/themes/seed.ts
 * For more refer: https://ant.design/docs/react/customize-theme#design-token
 */

seedTokens.colorPrimary = "#873AE3";
seedTokens.colorLink = "#873AE3";

/**
 * Derived from seed token
 * {@link https://ant.design/docs/react/customize-theme#map-token From official docs}
 *
 * Override these values here. After AntD derives mapTokens from specified algorithm using seedToken
 * these values will be overwritten
 */
const mapTokens: Partial<MapToken> = {
    fontSizeHeading1: 30,
    fontSizeHeading2: 24,
    fontSizeHeading3: 20,
    fontSizeHeading4: 18,
    fontSizeHeading5: 14,
    colorBgMask: "#344054B2",
    colorPrimaryBg: "#F9F5FF",
    // Derived from figma designs: lineHeight in px / fontSize in px
    lineHeight: 20 / 14,
    lineHeightHeading1: 40 / 30,
    lineHeightHeading2: 32 / 24,
    lineHeightHeading3: 28 / 20,
    lineHeightHeading4: 26 / 18,
    lineHeightLG: 24 / 16,
    lineHeightSM: 18 / 12,
};

const defaultComponentTokens: ComponentTokens = {
    Spin: { dotSizeSM: 32, dotSizeLG: 56, dotSize: 48, contentHeight: 400 },
    Tabs: {
        cardBg: "transparent",
        cardPadding: "8px 12px",
        cardPaddingLG: "10px 14px",
        colorBgContainer: "#F9F5FF",
        colorBorderSecondary: "transparent",
        colorBorder: "transparent",
    },
    Input: {
        paddingBlock: 4,
        paddingBlockLG: 8,
        paddingBlockSM: 0,
        paddingInline: 8,
        paddingInlineLG: 12,
    },
    Table: {
        borderColor: "#EAECF0",
        headerBg: "#F9FAFB",
        headerColor: "#475467",
        fontFamily: "Inter",
        cellFontSize: 14,
        stickyScrollBarBg: "#EAECF0",
    },
    Progress: {
        defaultColor: seedTokens.colorPrimary,
    },
    Select: {
        optionHeight: 40,
        multipleItemHeightLG: 24,
        multipleItemBg: "#FFF",
        multipleItemBorderColor: "#D0D5DD",
        optionActiveBg: "#F9FAFB",
        optionSelectedBg: "#F9FAFB",
        optionPadding: "8px 16px 8px 8px",
        optionSelectedFontWeight: "normal",
        colorBgFillSubtle: "#EAECF0",
    },
    Skeleton: {
        paragraphMarginTop: 16,
        blockRadius: 4,
    },
    InputNumber: {
        paddingInline: 12,
        paddingInlineLG: 12,
    },
    Button: {
        colorFillPrimaryHover: "#9D5BF1",
        colorBorder: "#D0D5DD",
        colorFillHover: "#F9FAFB",
        colorText: "#3D3D3D",
        colorTextPrimary: "#7228C8",
        colorFillDisabled: "#0000001A",
        colorTextDisabled: "#00000033",
    },
    Chips: {
        colorBorder: "#D0D5DD",
        colorText: "#3D3D3D",
        colorTextFgDisabled: "#98A2B3",
        colorBorderPrimaryBold: "#7228C8",
        colorBgFillPrimarySubtler: "#F9F5FF",
        colorBorderDisabled: "#0000001A",
        colorBgFillDisabled: "#0000001A",
    },
    Alert: {
        colorSuccessIcon: "#039855",
        colorSuccessBorder: "#32D583",
        colorSuccessText: "#027A48",
        colorSuccessBg: "#ECFDF3",
        colorWarningIcon: "#DC6803",
        colorWarningBorder: "#FDB022",
        colorWarningText: "#B54708",
        colorWarningBg: "#FFFAEB",
        colorErrorIcon: "#D92D20",
        colorErrorBorder: "#F97066",
        colorErrorText: "#B42318",
        colorErrorBg: "#FEF3F2",
        colorInfoIcon: "#7228C8",
        colorInfoBorder: "#B888F8",
        colorInfoText: "#7228C8",
        colorInfoBg: "#F9F5FF",
    },
};

export { seedTokens, mapTokens, defaultComponentTokens };
