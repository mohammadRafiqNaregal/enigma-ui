import { ReactNode } from "react";
import { GlobalToken } from "antd";

export interface StyledSkeletonProps {
    /**
     * The background/base color of the Skeleton component on top of which the Shimmer effect will occur.
     *
     * Defaults to `#eaecf0`.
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

    className?: string;
    style?: React.CSSProperties;
    token?: GlobalToken;
}

export interface SkeletonProps extends StyledSkeletonProps {
    children?: ReactNode;
}
