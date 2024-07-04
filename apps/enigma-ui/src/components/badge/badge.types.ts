import { ReactNode } from "react";
import { EnigmaTokens } from "@type/tokens";

export enum BadgeSize {
    small = "small",
    medium = "medium",
    large = "large",
}

export enum BadgeVariant {
    outlined = "outlined",
    filled = "filled",
}

export interface StyledBadgeProps {
    variant?: keyof typeof BadgeVariant;
    size?: keyof typeof BadgeSize;
    backgroundColor?: string;
    token: EnigmaTokens;
    color?: string;
    maxWidth?: string;
    className?: string;
    style?: React.CSSProperties;
}

export type VariantStylesProps = Omit<StyledBadgeProps, "size">;

export type SizeStylesProps = Pick<StyledBadgeProps, "size" | "token">;

export type BadgeProps = Omit<StyledBadgeProps, "token"> & {
    children: ReactNode;
};
