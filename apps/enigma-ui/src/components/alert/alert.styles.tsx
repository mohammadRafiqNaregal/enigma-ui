import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { Alert } from "antd";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { AlertProps } from "./alert.types";

export const colorMappings = {
    success: {
        borderColor: "colorSuccessBorder",
        bgColor: "colorSuccessBg",
        iconColor: "colorSuccessIcon",
        textColor: "colorSuccessText",
    },
    info: {
        borderColor: "colorInfoBorder",
        bgColor: "colorInfoBg",
        iconColor: "colorInfoIcon",
        textColor: "colorInfoText",
    },
    warning: {
        borderColor: "colorWarningBorder",
        bgColor: "colorWarningBg",
        iconColor: "colorWarningIcon",
        textColor: "colorWarningText",
    },
    error: {
        borderColor: "colorErrorBorder",
        bgColor: "colorErrorBg",
        iconColor: "colorErrorIcon",
        textColor: "colorErrorText",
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
        border-color: ${token.Alert?.[borderColor]};
        background-color: ${token.Alert?.[bgColor]};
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
            return token.Alert?.[descriptionColor];
        }};
    }
`;

export const StyledMessage = styled.div<{ type; token }>`
    color: ${({ type, token }) => {
        const descriptionColor = colorMappings[type].textColor;
        return token.Alert?.[descriptionColor];
    }};
    font-weight: 500;
`;
