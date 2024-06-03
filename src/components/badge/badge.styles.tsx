import { css } from "@emotion/react";
import styled from "@emotion/styled";
import {
    BadgeSize,
    BadgeVariant,
    SizeStylesProps,
    StyledBadgeProps,
    VariantStylesProps,
} from "./badge.types";

const getBadgeSize = ({ size, token }: SizeStylesProps) => {
    switch (size) {
        case BadgeSize.small:
            return css`
                padding: 2px 8px;
                font-size: ${token.fontSizeIcon}px;
                line-height: ${token.lineHeightSM};
            `;
        case BadgeSize.large:
            return css`
                padding: 4px 12px;
                font-size: ${token.fontSize}px;
                line-height: ${token.lineHeight};
            `;
        case BadgeSize.medium:
        default:
            return css`
                padding: 2px 12px;
                font-size: ${token.fontSize}px;
                line-height: ${token.lineHeight};
            `;
    }
};

const getVariantStyles = ({
    variant,
    color,
    backgroundColor,
    token,
}: VariantStylesProps) => {
    const badgeTextColor = color ?? token.colorPrimary;
    const badgeBackgroundColor = backgroundColor ?? token.colorPrimaryBg;

    switch (variant) {
        case BadgeVariant.filled:
            return css`
                border: ${token.borderRadiusXS}px solid ${badgeBackgroundColor};
                background-color: ${badgeBackgroundColor};
                color: ${badgeTextColor};
            `;
        case BadgeVariant.outlined:
        default:
            return css`
                border: ${token.borderRadiusXS}px solid ${badgeTextColor};
                color: ${badgeTextColor};
            `;
    }
};

const getEllipsisStyles = (maxWidth: string) => css`
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: ${maxWidth};
`;

export const StyledBadge = styled.span<StyledBadgeProps>`
    display: inline-block;
    justify-content: center;
    align-items: center;
    border-radius: 16px;
    font-weight: 500;
    font-family: ${({ token }) => token.fontFamily};
    ${({ size, token }) => getBadgeSize({ size, token })}
    ${({ variant, color, backgroundColor, token }) =>
        getVariantStyles({ variant, color, backgroundColor, token })}
    ${({ maxWidth }) => maxWidth && getEllipsisStyles(maxWidth)}
`;
