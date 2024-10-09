import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { SkeletonVariant, StyledSkeletonProps } from "./skeleton.types";

export const StyledSkeleton = styled.div<StyledSkeletonProps>`
    background-color: ${({
        token,
        backgroundColor = token?.color.bg.fill.fillSubtle,
    }) => backgroundColor};
    height: auto;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border-radius: ${({ token }) => token?.radius.radiusSm};
    &:not(:first-child) {
        margin-top: ${({ token }) => token?.spacing.spacing200};
    }

    /* when variant  = text, height of skeleton will be 80% */
    ${({ variant = SkeletonVariant.rectangular }) =>
        variant === SkeletonVariant.text &&
        css`
            transform: scale(1, 0.8);
            -webkit-transform: scale(1, 0.8);
        `}

    /* Only apply shimmer effect when active = true */
    ${({ token, active, color = token?.color.bg.fill.fillSubtler }) =>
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
                    ${color},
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
