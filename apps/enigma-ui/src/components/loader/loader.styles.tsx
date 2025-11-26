import { css } from "@emotion/css";
import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";

export const StyledContent = styled.div`
    padding: 50px;
`;

export const loaderClass = css`
    &&&& {
        max-height: none;
    }
`;

const emotionSpinAnimation = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

export const loadingAnimation = (size: string) => css`
    animation: ${emotionSpinAnimation} 1.2s linear infinite;
    transform-origin: center center;
    width: ${size};
    height: ${size};
`;

export const LoaderWrapper = styled.div<{ size: string }>`
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: ${({ size }) => size};
`;
