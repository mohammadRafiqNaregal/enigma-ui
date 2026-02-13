import { css } from "@emotion/react";
import styled from "@emotion/styled";
import type { EnigmaTokens } from "@type/tokens";
import type {
    StepIndicatorStatusType,
    StepIndicatorSize,
    StyledStepIndicatorItemContext,
} from "./stepIndicator.types";
import {
    STEP_INDICATOR_STATUS,
    STEP_INDICATOR_MIN_WIDTH,
} from "./stepIndicator.constants";

const getStatusColor = (
    status: StepIndicatorStatusType,
    token: EnigmaTokens
) => {
    const config = {
        [STEP_INDICATOR_STATUS.default]: {
            bg: token.color.border.borderSecondary,
            title: token.color.text.default,
            description: token.color.text.textSecondary,
        },
        [STEP_INDICATOR_STATUS.complete]: {
            bg: token.color.border.borderPrimary,
            title: token.color.text.default,
            description: token.color.text.textSecondary,
        },
        [STEP_INDICATOR_STATUS.active]: {
            bg: token.color.border.borderPrimaryBold,
            title: token.color.text.default,
            description: token.color.text.textSecondary,
        },
        [STEP_INDICATOR_STATUS.pending]: {
            bg: token.color.border.borderDisabled,
            title: token.color.text.textDisabled,
            description: token.color.text.textDisabled,
        },
        [STEP_INDICATOR_STATUS.error]: {
            bg: token.color.border.borderDangerBold,
            title: token.color.text.default,
            description: token.color.text.textSecondary,
        },
    } as const;
    return config[status];
};

const getSizeWiseStyles = (size: StepIndicatorSize, token: EnigmaTokens) => {
    const config = {
        small: {
            iconSize: 16,
            // textTransform type in styleDictionary comes as `string` but system wants TextTransform type
            title: { ...token.body.md.semiBold, textTransform: "none" },
            description: { ...token.body.sm.regular, textTransform: "none" },
            spacing: token.spacing.spacing150,
            borderTop: token.spacing.spacing25,
        },
        medium: {
            iconSize: token.size.size100,
            title: { ...token.body.lg.semiBold16, textTransform: "none" },
            description: { ...token.body.md.regular, textTransform: "none" },
            spacing: token.spacing.spacing200,
            borderTop: token.spacing.spacing50,
        },
        large: {
            iconSize: token.size.size200,
            title: { ...token.h4.semiBold18, textTransform: "none" },
            description: { ...token.body.lg.regular, textTransform: "none" },
            spacing: token.spacing.spacing200,
            borderTop: token.spacing.spacing50,
        },
    } as const;

    return config[size];
};

export const StyledStepIndicatorRoot = styled.div`
    position: relative;
`;

const getCommonScrollStyle = (show: boolean) => `
    position: absolute;
    opacity: ${show ? 1 : 0};
    visibility: ${show ? "visible" : "hidden"};
    transition: opacity 0.2s ease;
    display: flex;
    align-items: center;
    height: 100%;
    top: 0;
    z-index: 1;
    pointer-events: none;
    button {
        pointer-events: all;
    }
`;

export const StyledStepIndicatorScrollIndicator = styled.div<{
    show: boolean;
    token: EnigmaTokens;
    direction: "left" | "right";
}>`
    ${({ show, token, direction }) => {
        const position = direction === "left" ? "left: 0;" : "right: 0;";
        const rotation =
            direction === "right" ? "transform: rotate(180deg);" : "";

        return `
        ${getCommonScrollStyle(show)}
            ${position}
            padding: 0 ${token.spacing.spacing600} 0 ${token.spacing.spacing200};
            background: linear-gradient(
                90deg,
                ${token.color.bg.surface.default},
                ${token.color.bg.surface.default},
                ${token.color.bg.surface.default}00
            );
            ${rotation}
        `;
    }}
`;
export const StyledStepIndicatorScrollWindow = styled.section`
    position: relative;
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: none;
    -ms-overflow-style: none; /* IE and Edge */
    ::-webkit-scrollbar {
        display: none;
    }
`;

export const StyledStepIndicatorContainer = styled.ul<{
    token: EnigmaTokens;
}>`
    display: flex;
    flex-wrap: nowrap;
    position: relative;
    align-items: start;
    list-style: none;
    margin: 0;
    padding: 0;
    min-width: 100%;
    gap: ${({ token }) => token.spacing.spacing200};
    width: fit-content;
`;

export const StyledStepIndicatorItemContainer = styled.li<StyledStepIndicatorItemContext>`
    ${({ token, status, size, onClick }) => {
        const sizeStyles = getSizeWiseStyles(size, token);
        const statusColors = getStatusColor(status, token);

        return css`
            display: flex;
            min-width: ${STEP_INDICATOR_MIN_WIDTH}px;
            width: 100%;
            gap: ${token.spacing.spacing100};
            border-top: ${sizeStyles.borderTop} solid ${statusColors.bg};
            padding-top: ${sizeStyles.spacing};
            cursor: ${onClick ? "pointer" : "default"};
            transition: all 0.2s ease;
        `;
    }}
`;

export const StyledStepIndicatorItemTitle = styled.div<StyledStepIndicatorItemContext>`
    ${({ status, size, token }) => {
        const sizeStyles = getSizeWiseStyles(size, token);
        const statusColors = getStatusColor(status, token);
        const height = sizeStyles.title.lineHeight;

        return css`
            ${sizeStyles.title};
            color: ${statusColors.title};
            overflow: hidden;
            text-overflow: ellipsis;
            max-height: calc(${height} * 2);
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            transition: all 0.2s ease;
        `;
    }}
`;

export const StyledStepIndicatorItemDescription = styled.div<StyledStepIndicatorItemContext>`
    ${({ status, size, token }) => {
        const sizeStyles = getSizeWiseStyles(size, token);
        const statusColors = getStatusColor(status, token);
        const height = sizeStyles.description.lineHeight;

        return css`
            ${sizeStyles.description};
            color: ${statusColors.description};
            overflow: hidden;
            text-overflow: ellipsis;
            max-height: calc(${height} * 3);
            display: -webkit-box;
            -webkit-line-clamp: 3;
            -webkit-box-orient: vertical;
            transition: all 0.2s ease;
        `;
    }}
`;

export const StyledStepIndicatorIcon = styled.div<StyledStepIndicatorItemContext>`
    ${({ token }) => css`
        margin-top: ${token.spacing.spacing25};
    `}
`;
