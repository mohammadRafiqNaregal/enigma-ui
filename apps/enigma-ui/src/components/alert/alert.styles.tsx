import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { Alert } from "antd";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { EnigmaTokens } from "@type/tokens";
import { AlertProps } from "./alert.types";

export const colorMappings = {
    success: {
        borderColor: "borderSuccess",
        bgColor: "surfaceSuccess",
        iconColor: "iconSuccess",
        textColor: "textSuccess",
    },
    info: {
        borderColor: "borderPrimary",
        bgColor: "surfacePrimary",
        iconColor: "iconPrimary",
        textColor: "textPrimary",
    },
    warning: {
        borderColor: "borderCaution",
        bgColor: "surfaceCaution",
        iconColor: "iconCaution",
        textColor: "textCaution",
    },
    error: {
        borderColor: "borderDanger",
        bgColor: "surfaceDanger",
        iconColor: "iconDanger",
        textColor: "textDanger",
    },
} as const;

const enum ActionPlacement {
    RIGHT = "right",
    BOTTOM = "bottom",
}

const getActionPlacementCSS = (actionPlacement) => {
    if (actionPlacement === ActionPlacement.RIGHT)
        return css`
            display: flex;
            align-items: center;
        `;
    return css``;
};

const getComponentCss = (type: AlertProps["type"]) => {
    if (!type) return css``;
    const token = useEnigmaToken();
    const { borderColor, bgColor } = colorMappings[type];
    return css`
        border-color: ${token.color.border[borderColor]};
        background-color: ${token.color.bg?.surface?.[bgColor]};
    `;
};

export const StyledAlert = styled(Alert)<AlertProps>`
    padding: 16px;
    ${({ actionPlacement }) => getActionPlacementCSS(actionPlacement)}
    gap: 12px;
    ${({ type }) => getComponentCss(type)};
`;

export const StyledIcon = styled.div`
    && {
        margin-inline-end: 0px;
    }
`;

export const StyledDescription = styled.div<{
    type: AlertProps["type"];
    token: EnigmaTokens;
}>`
    display: flex;
    flex-direction: column;
    gap: 12px;
    .enigma-alert-description.enigma-alert-description {
        color: ${({ type, token }) => {
            const descriptionColor = colorMappings[type!].textColor;
            return token.color.text?.[descriptionColor];
        }};
    }
`;

export const StyledMessage = styled.div<{
    type: AlertProps["type"];
    token: EnigmaTokens;
}>`
    color: ${({ type, token }) => {
        const descriptionColor = colorMappings[type!].textColor;
        return token.color.text?.[descriptionColor];
    }};
    font-weight: 500;
`;
