import styled from "@emotion/styled";
import { Line } from "rc-progress";
import { EnigmaTokens } from "@type/tokens";
import { SizeV2 } from "../../types/sizing";
import { InfoPosition, ProgressType } from "./progress.types";

const CircleSizeStyles = (tokens) => ({
    xxsmall: {
        fontSize: tokens?.typography?.fontSize?.size300,
        lineHeight: tokens?.typography?.fontLineheight?.fontLineheight500,
    },
    xsmall: {
        fontSize: tokens?.typography?.fontSize?.size600,
        lineHeight: tokens?.typography?.fontLineheight?.fontLineheight800,
    },
    small: {
        fontSize: tokens?.typography?.fontSize?.size650,
        lineHeight: tokens?.typography?.fontLineheight?.fontLineheight1000,
    },
    medium: {
        fontSize: tokens?.typography?.fontSize?.size750,
        lineHeight: tokens?.typography?.fontLineheight?.fontLineheight1100,
    },
    large: {
        fontSize: tokens?.typography?.fontSize?.size900,
        lineHeight: tokens?.typography?.fontLineheight?.fontLineheight1500,
    },
});

interface LineInfoProps {
    tokens: EnigmaTokens;
    infoPosition: InfoPosition;
    percent: number;
}

// Props interface specific to circle info
interface CircleInfoProps {
    tokens: EnigmaTokens;
    circleSize: string;
    percent: number;
}

export const StyledLineInfo = styled.div<LineInfoProps>`
    text-align: ${({ infoPosition }) => {
        if (infoPosition === InfoPosition.Right) return "start";
        return "end";
    }};
    color: ${({ tokens }) => tokens.color.text.default};
    word-break: normal;
    width: ${({ infoPosition, percent, tokens }) => {
        if (infoPosition === InfoPosition.Right)
            return tokens.spacing.spacing600;
        if (
            [InfoPosition.TopFloat, InfoPosition.BottomFloat].includes(
                infoPosition
            )
        ) {
            return `${percent + 3}%`;
        }
        return "auto";
    }};
    font-size: ${({ tokens }) => tokens.typography.fontSize.size300};
    font-family: ${({ tokens }) => {
        return `${tokens.typography.fontFamily.sans}`;
    }};
    line-height: initial;
    position: initial;
    margin-left: ${({ infoPosition, tokens }) =>
        infoPosition === InfoPosition.Right
            ? tokens.spacing.spacing150
            : tokens.spacing.spacingNone};
    margin-right: 0;
    left: initial;
    right: initial;
`;

export const StyledCircleInfo = styled.div<CircleInfoProps>`
    text-align: center;
    color: ${({ tokens }) => tokens.color.text.default};
    word-break: normal;
    width: auto;
    font-weight: ${({ tokens }) => tokens.typography.fontWeight.medium};
    font-family: ${({ tokens }) => {
        return `${tokens.typography.fontFamily.sans}`;
    }};
    font-size: ${({ circleSize, tokens }) =>
        CircleSizeStyles(tokens)[circleSize]?.fontSize};
    line-height: ${({ circleSize, tokens }) =>
        CircleSizeStyles(tokens)[circleSize]?.lineHeight};
    position: absolute;
    margin-left: auto;
    margin-right: auto;
    left: 0;
    right: 0;
`;

export const StyledProgress = styled.div<{
    infoPosition: InfoPosition;
    size: number;
    type: ProgressType;
}>`
    position: relative;
    display: ${({ type, infoPosition }) => {
        if (type === ProgressType.Circle || infoPosition === InfoPosition.Right)
            return "flex";

        return "block";
    }};
    width: ${({ size, type }) =>
        type === ProgressType.Circle ? `${size}px` : "auto"};
    align-items: center;

    & > svg {
        margin: 8px 0;
    }
`;

export const StyledCustomContent = styled.div<{
    isHalfCircle: boolean;
    tokens: EnigmaTokens;
}>`
    position: absolute;
    right: ${({ tokens }) => tokens.spacing.spacing200};
    font-size: ${({ tokens }) => tokens.typography.fontSize.size200};
    line-height: ${({ tokens }) => tokens.spacing.spacing200};
    top: ${({ isHalfCircle, tokens }) => {
        if (isHalfCircle) {
            return tokens.spacing.spacing700;
        }

        return tokens.spacing.spacing900;
    }};
    font-family: ${({ tokens }) => {
        return `${tokens.typography.fontFamily.sans}`;
    }};
`;

export const StyledCustomTextContent = styled.div<{
    circleSize: string;
    type: string;
    tokens: EnigmaTokens;
}>`
    line-height: ${({ tokens }) =>
        tokens.typography.fontLineheight.fontLineheight500};
    font-size: ${({ type, circleSize, tokens }) => {
        if (
            type === ProgressType.Circle &&
            (circleSize === SizeV2.medium || circleSize === SizeV2.large)
        ) {
            return tokens.typography.fontSize.size300;
        }

        return tokens.typography.fontSize.size200;
    }};
    font-family: ${({ tokens }) => {
        return `${tokens.typography.fontFamily.sans}`;
    }};
`;

export const StyledInfoFloatText = styled.span<{
    infoPosition: InfoPosition;
    tokens: EnigmaTokens;
}>`
    display: inline-block;
    padding: ${({ tokens }) => {
        return `${tokens.spacing.spacing100} ${tokens.spacing.spacing150}`;
    }};
    border: ${({ tokens }) => {
        return `1px solid ${tokens.color.gray.gray200}`;
    }};
    box-shadow:
        0px 12px 16px -4px rgba(16, 24, 40, 0.08),
        0px 4px 6px -2px rgba(16, 24, 40, 0.03);
    border-radius: ${({ tokens }) => {
        return `${tokens.radius.radiusMd}`;
    }};
    font-family: ${({ tokens }) => {
        return `${tokens.typography.fontFamily.sans}`;
    }};
`;

export const StyledProgressLine = styled(Line)<{ tokens: EnigmaTokens }>`
    height: ${({ tokens }) => `${tokens.spacing.spacing100} !important`};
    width: 100% !important;

    & > svg {
        height: 100% !important;
        width: 100% !important;
    }
`;
