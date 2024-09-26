import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { Alert } from "antd";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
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
        textColor: "textCaution",
    },
};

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

const getComponentCss = (type) => {
    const token = useEnigmaToken();
    const borderColor = colorMappings[type].borderColor;
    const bgColor = colorMappings[type].bgColor;
    return css`
        border-color: ${token.color.border?.[borderColor]};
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

export const StyledDescription = styled.div<{ type; token }>`
    display: flex;
    flex-direction: column;
    gap: 12px;
    .enigma-alert-description {
        color: ${({ type, token }) => {
            const descriptionColor = colorMappings[type].textColor;
            return token.color.text?.[descriptionColor];
        }};
    }
`;

export const StyledMessage = styled.div<{ type; token }>`
    color: ${({ type, token }) => {
        const descriptionColor = colorMappings[type].textColor;
        return token.color.text?.[descriptionColor];
    }};
    font-weight: 500;
`;
