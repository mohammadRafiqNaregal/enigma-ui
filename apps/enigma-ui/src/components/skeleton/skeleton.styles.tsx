import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { StyledSkeletonProps } from "./skeleton.types";

const DEFAULT_SKELETON_BACKGROUND = "#eaecf0";

export const StyledSkeleton = styled.div<StyledSkeletonProps>`
    background-color: ${({ color = DEFAULT_SKELETON_BACKGROUND }) => color};
    height: 16px;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border-radius: ${({ token }) => token?.Skeleton?.blockRadius}px;
    &:not(:first-child) {
        margin-top: ${({ token }) => token?.Skeleton?.paragraphMarginTop}px;
    }

    /* Only apply shimmer effect when active = true */
    ${({ active }) =>
        active &&
        css`
            &::after {
                content: "";
                position: absolute;
                width: 100%;
                height: 100%;
                background-image: linear-gradient(
                    90deg,
                    transparent,
                    #f8f8f8,
                    transparent
                );
                animation: shimmer-transition 500ms linear infinite 1ms;
            }
        `}

    @keyframes shimmer-transition {
        0% {
            transform: translateX(-100%);
        }
        100% {
            transform: translateX(100%);
        }
    }
`;
