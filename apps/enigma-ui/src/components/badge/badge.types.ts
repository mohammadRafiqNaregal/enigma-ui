import { SizeKeysV2 } from "@type/sizing";
import { EnigmaTokens } from "@type/tokens";

export enum BadgeType {
    neutral = "neutral",
    error = "error",
    info = "info",
    primary = "primary",
    success = "success",
    warning = "warning",
}

export type TBadgeTypes = keyof typeof BadgeType;

export type TBadgeSize = Extract<SizeKeysV2, "xxsmall" | "xsmall" | "small">;

export enum BadgeVariant {
    solid = "solid",
    outline = "outline",
}
export type TBadgeVariant = keyof typeof BadgeVariant;
export interface BadgeProps {
    label: string;
    type?: TBadgeTypes;
    size?: TBadgeSize;
    icon?: React.ReactNode;
    variant?: TBadgeVariant;
}

export interface StyledBadgeProps {
    type: TBadgeTypes;
    size: TBadgeSize;
    variant: TBadgeVariant;
    token: EnigmaTokens;
}
