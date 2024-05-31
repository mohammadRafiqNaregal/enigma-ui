import React from "react";
import { theme } from "antd";
import { StyledSkeleton } from "./skeleton.styles";
import { SkeletonProps } from "./skeleton.types";

export const Skeleton: React.FC<SkeletonProps> = ({
    children,
    rows = 1,
    active = true,
    ...rest
}: SkeletonProps) => {
    const { token } = theme.useToken();
    return (
        <>
            {Array.from({ length: rows }, (_, index) => (
                <StyledSkeleton
                    key={index}
                    active={active}
                    {...rest}
                    token={token}
                >
                    {children}
                </StyledSkeleton>
            ))}
        </>
    );
};
