import { ReactNode } from "react";
import { EnigmaTokens } from "@type/tokens";

export enum SkeletonVariant {
    text = "text",
    rectangular = "rectangular",
}
export interface StyledSkeletonProps {
    /**
     * The background/base color of the Skeleton component on top of which the Shimmer effect will occur.
     *
     * Defaults to `#eaecf0`.
     */
    backgroundColor?: string;

    /**
     * The color of the Shimmer.
     *
     * Defaults to `#f8f8f8`.
     */
    color?: string;

    /**
     * Show animation effect.
     *
     * Defaults to `true`.
     */
    active?: boolean;

    /**
     * Set the row count of paragraph
     *
     * Defaults to `1`.
     */
    rows?: number;

    /**
     * Sets the variant of Skeleton
     *
     * variant = "text" adjusts its height dynamically according to font size.
     *
     * variant = "rectangular" by default comes with rounded border. Use custom style to give it any desired shape like square, circular etc
     *
     * Defaults to `text`.
     */
    variant?: keyof typeof SkeletonVariant;

    className?: string;
    style?: React.CSSProperties;
    token?: EnigmaTokens;
}

export interface SkeletonProps extends StyledSkeletonProps {
    children?: ReactNode;
}
