import React from "react";
import { css } from "@emotion/css";
import styled from "@emotion/styled";
import {
    CloseOutlined,
    CheckCircleOutlined,
    AlertCircleOutlined,
    AlertTriangleOutlined,
    InfoCircleOutlined,
} from "@phonepe/enigma-ui-icons";
import { ConsumerTokens, EnigmaTokens } from "@type/tokens";
import { fontWeight } from "@css/variables";
import { ToastType } from "./toast.types";

const ICONS = {
    [ToastType.SUCCESS]: CheckCircleOutlined,
    [ToastType.ERROR]: AlertCircleOutlined,
    [ToastType.WARNING]: AlertTriangleOutlined,
    [ToastType.INFO]: InfoCircleOutlined,
    [ToastType.BRAND]: InfoCircleOutlined,
};

function getNotificationStyles(token: ConsumerTokens, type: ToastType) {
    const {
        color: { border, bg, text },
    } = token;
    switch (type) {
        case ToastType.SUCCESS:
            return {
                border: border.borderSuccess,
                background: bg.surface.surfaceSuccess,
                text: text.textSuccess,
            };
        case ToastType.WARNING:
            return {
                border: border.borderCaution,
                background: bg.surface.surfaceCaution,
                text: text.textCaution,
            };
        case ToastType.ERROR:
            return {
                border: border.borderDanger,
                background: bg.surface.surfaceDanger,
                text: text.textDanger,
            };
        case ToastType.BRAND:
            return {
                border: border.borderBrand,
                background: bg.surface.surfaceBrand,
                text: text.textBrand,
            };
        case ToastType.INFO:
        default:
            return {
                border: border.borderInfo,
                background: bg.surface.surfaceInfo,
                text: text.textInfo,
            };
    }
}

export const StyledNotificationContent = styled.div<{
    token: EnigmaTokens;
    type: ToastType;
}>`
    ${({ token, type }) => {
        const { spacing700, spacing100 } = token.spacing;

        const baseCss = `
            padding-right: ${spacing700};
            margin-top: -${spacing100};
            font-weight: ${fontWeight.fontMedium};
            font-size: 16px;
        `;

        if (type === ToastType.CUSTOM) return baseCss;
        const { text } = getNotificationStyles(token, type);

        return `
            ${baseCss}
            color: ${text};
    `;
    }}
`;

export const StyledCloseButton = styled(CloseOutlined)``;

export const closeButtonClass = css``;

export const getIcon = (token: EnigmaTokens, type: ToastType) => {
    if (type === ToastType.CUSTOM) return null;
    const Icon = ICONS[type];
    const styles = getNotificationStyles(token, type);
    return <Icon color={styles.text} aria-label={`icon-${type}`} />;
};

export const styledNotificationWrapper = (
    token: EnigmaTokens,
    type: ToastType
) => {
    const {
        spacing: { spacing200 },
        radius: { radiusMd },
    } = token;

    const baseCss = `
        border-radius: ${radiusMd};
        padding: ${spacing200} 20px;
        width: auto;
        min-width: 400px;
    `;

    if (type === ToastType.CUSTOM)
        return css`
            ${baseCss}
        `;

    const { background, border } = getNotificationStyles(token, type);
    return css`
        &&&& {
            ${baseCss}
            border: 1px solid ${border};
            background-color: ${background};

            a:has(> ${`.${closeButtonClass}`}) {
                top: 18px;
            }
        }
    `;
};
