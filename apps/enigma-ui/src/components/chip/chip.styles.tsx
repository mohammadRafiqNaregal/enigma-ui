import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { Size, SizeHeightMappings } from "@type/sizing";
import { StyledChipProps, StyledSuffixContainerProps } from "./chip.types";

export const StyledChip = styled.button<StyledChipProps>`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;
    border-radius: 4px;
    height: ${({ size }) =>
        SizeHeightMappings[size ? Size[size] : Size.medium]};
    padding-inline: ${({ hasPrefix, hasSuffix }) => {
        const paddingLeft = hasPrefix || hasSuffix ? "8px" : "16px";
        const paddingRight = hasSuffix ? "4px" : hasPrefix ? "8px" : "16px";
        return `${paddingLeft} ${paddingRight}`;
    }};
    min-width: max-content;

    ${({ token }) => {
        return css`
            background: ${token.colorWhite};
            color: ${token.Chips?.colorText};
            border: 1px solid ${token.Chips?.colorBorder};
            font-family: ${token.fontFamily};
            font-size: ${token.fontSize}px;
            line-height: ${token.lineHeightLG};
        `;
    }}
    ${({ hasSuffix, hasOnClick, disabled, selected, token }) => {
        if (disabled) {
            return css`
                color: ${token.Chips?.colorTextFgDisabled};
                border-color: ${token.Chips?.colorBorderDisabled};
                background: ${token.Chips?.colorBgFillDisabled};
                cursor: not-allowed;
            `;
        }

        if (selected) {
            return css`
                border-color: ${token.Chips?.colorBorderPrimaryBold};
                background: ${token.Chips?.colorBgFillPrimarySubtler};
            `;
        }

        if (hasSuffix && !hasOnClick) {
            return css`
                cursor: default;
            `;
        }

        return css`
            :hover {
                border-color: ${token.Chips?.colorBorderPrimaryBold};
            }
        `;
    }};
`;

export const StyledSuffixContainer = styled.span<StyledSuffixContainerProps>`
    display: inline-flex;
    align-items: center;
    cursor: pointer;
    opacity: 0.8;
    transition: opacity 0.2s;

    ${({ disabled }) => {
        if (disabled) {
            return css`
                cursor: not-allowed;
            `;
        }

        return css`
            :hover {
                opacity: 1;
            }
        `;
    }}
`;

export const StyledChipGroup = styled.div`
    display: flex;
    gap: 12px;
`;
