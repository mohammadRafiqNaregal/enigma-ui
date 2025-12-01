import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { EnigmaTokens } from "@type/tokens";
import { AlertProps } from "./alert.types";

export const colorMappings = {
    success: {
        borderColor: "borderSuccessBold",
        bgColor: "surfaceSuccess",
        iconColor: "iconSuccess",
        textColor: "textSuccess",
    },
    primary: {
        borderColor: "borderPrimaryBold",
        bgColor: "surfacePrimary",
        iconColor: "iconPrimary",
        textColor: "textPrimary",
    },
    warning: {
        borderColor: "borderCautionBold",
        bgColor: "surfaceCaution",
        iconColor: "iconCaution",
        textColor: "textCaution",
    },
    error: {
        borderColor: "borderDangerBold",
        bgColor: "surfaceDanger",
        iconColor: "iconDanger",
        textColor: "textDanger",
    },
    neutral: {
        borderColor: "default",
        bgColor: "surfaceLayer2",
        iconColor: "default",
        textColor: "default",
    },
} as const;

const getComponentCss = (type: AlertProps["type"]) => {
    if (!type) return css``;
    const token = useEnigmaToken();
    const { borderColor, bgColor } = colorMappings[type];
    return css`
        border: 1px solid ${token.color.border[borderColor]};
        background-color: ${token.color.bg?.surface?.[bgColor]};
        border-radius: ${token.radius.radiusLg};
    `;
};

export const StyledAlert = styled.div<
    Pick<AlertProps, "type"> & {
        hasDescription: boolean;
        hasActions: boolean;
        token: EnigmaTokens;
    }
>`
    display: flex;
    align-items: ${({ hasDescription, hasActions }) =>
        !hasDescription && !hasActions ? "center" : "flex-start"};
    padding: ${({ token }) => token.spacing.spacing200};
    gap: ${({ token }) => token.spacing.spacing150};
    ${({ type }) => getComponentCss(type)};

    @media (max-width: 600px) {
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
    }
`;

export const StyledMain = styled.div`
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    min-width: 0;

    @media (max-width: 600px) {
        flex-basis: 100%;
        order: 3;
    }
`;

export const StyledHeader = styled.div<{
    token: EnigmaTokens;
}>`
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: ${({ token }) => token.spacing.spacing50};
    min-width: 0;
    width: 100%;
`;

export const StyledIcon = styled.div`
    flex-shrink: 0;
    width: 20px;
    height: 20px;
    & > svg {
        width: 20px;
        height: 20px;
        display: block;
    }
    @media (max-width: 600px) {
        order: 1;
    }
`;

export const StyledDescription = styled.div<{
    type: AlertProps["type"];
    token: EnigmaTokens;
}>`
    margin-top: ${({ token }) => token.spacing.spacing25};
    .enigma-alert-description {
        color: ${({ type, token }) => {
            const descriptionColor = colorMappings[type as string].textColor;
            return token.color.text?.[descriptionColor];
        }};
        font-size: ${({ token }) => token.typography.fontSize.size300};
        font-weight: ${({ token }) => token.typography.fontWeight.regular};
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }
`;

export const StyledMessage = styled.div<{
    type: AlertProps["type"];
    token: EnigmaTokens;
}>`
    color: ${({ type, token }) => {
        const descriptionColor = colorMappings[type as string].textColor;
        return token.color.text?.[descriptionColor];
    }};
    font-weight: ${({ token }) => token.typography.fontWeight.semiBold};
    font-size: ${({ token }) => token.typography.fontSize.size300};
    flex: 1 1 auto;
    min-width: 0; /* crucial for ellipsis inside flex */
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

export const StyledActionsContainer = styled.div<{
    token: EnigmaTokens;
}>`
    display: flex;
    gap: ${({ token }) => token.spacing.spacing200};
    margin-top: ${({ token }) => token.spacing.spacing150};
`;

export const StyledCloseButton = styled.button`
    background: transparent;
    border: none;
    padding: 0;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    @media (max-width: 600px) {
        order: 2;
    }
`;
