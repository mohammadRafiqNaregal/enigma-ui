import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { EnigmaTokens } from "@type/tokens";
import { SizeHeightMappingsV2 as SizeHeightMappings } from "@type/sizing";
import {
    TBadgeSize,
    TBadgeTypes,
    StyledBadgeProps,
    TBadgeVariant,
} from "./badge.types";

const iconStyles = {
    xxsmall: css`
        height: 12px;
        width: 12px;
    `,
    xsmall: css`
        height: 16px;
        width: 16px;
    `,
    small: css`
        height: 16px;
        width: 16px;
    `,
};

const getStyleToken = (size: TBadgeSize, token: EnigmaTokens) => {
    const sizeStyles = {
        xxsmall: css`
            font-size: ${token.typography.fontSize.size200};
            padding: ${token.spacing.spacing25} ${token.spacing.spacing100};
            height: ${SizeHeightMappings[size]};
        `,
        xsmall: css`
            font-size: ${token.typography.fontSize.size300};
            padding: ${token.spacing.spacing25} ${token.spacing.spacing150};
            height: ${SizeHeightMappings[size]};
        `,
        small: css`
            font-size: ${token.typography.fontSize.size300};
            padding: ${token.spacing.spacing50} ${token.spacing.spacing150};
            height: ${SizeHeightMappings[size]};
        `,
    };
    return sizeStyles[size];
};

const getVariantStyle = (variant: TBadgeVariant) => {
    const styles = {
        solid: css``,
        outline: css`
            background-color: transparent;
            border-width: 1.5px;
            border-style: solid;
        `,
    };
    return styles[variant];
};

const badgeColor = (type: TBadgeTypes, token: EnigmaTokens) => {
    const colorStyles = {
        error: css`
            background-color: ${token.color.bg.surface.surfaceDanger};
            color: ${token.color.text.textDanger};
            border-color: ${token.color.border.borderDangerBold};
        `,
        success: css`
            background-color: ${token.color.bg.surface.surfaceSuccess};
            color: ${token.color.text.textSuccess};
            border-color: ${token.color.border.borderSuccessBold};
        `,
        warning: css`
            background-color: ${token.color.bg.surface.surfaceCaution};
            color: ${token.color.text.textCaution};
            border-color: ${token.color.border.borderCautionBold};
        `,
        info: css`
            background-color: ${token.color.bg.surface.surfaceInfo};
            color: ${token.color.text.textInfo};
            border-color: ${token.color.border.borderInfoBold};
        `,
        primary: css`
            background-color: ${token.color.bg.surface.surfacePrimary};
            color: ${token.color.text.textPrimary};
            border-color: ${token.color.border.borderPrimaryBold};
        `,
        neutral: css`
            background-color: ${token.color.gray.gray100};
            color: ${token.color.gray.gray700};
            border-color: ${token.color.gray.gray500};
        `,
    };
    return colorStyles[type] ?? colorStyles.neutral;
};

export const StyledBadge = styled.span<StyledBadgeProps>`
    max-width: 100%;
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: ${({ token }) => token.radius.radiusXl};
    font-weight: ${({ token }) => token.typography.fontWeight.medium};
    white-space: nowrap;
    ${({ size, token }) => getStyleToken(size, token)}
    ${({ type, token }) => badgeColor(type, token)}
    ${({ variant }) => getVariantStyle(variant)}
    gap: ${({ token }) => token.spacing.spacing50};
`;

export const BadgeIcon = styled.span<{
    size: TBadgeSize;
    token: EnigmaTokens;
    type: TBadgeTypes;
}>`
    flex-shrink: 0;
    line-height: 0;
    ${({ size }) => iconStyles[size]};

    color: ${({ type, token }) => {
        const colorMap = {
            error: token.color.icon.iconDanger,
            success: token.color.icon.iconSuccess,
            warning: token.color.icon.iconCaution,
            info: token.color.icon.iconInfo,
            primary: token.color.icon.iconPrimary,
            neutral: token.color.gray.gray700,
        };
        return colorMap[type];
    }};
    svg {
        height: inherit;
        width: inherit;
        color: inherit;
    }
`;

export const BadgeLabel = styled.span`
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;
