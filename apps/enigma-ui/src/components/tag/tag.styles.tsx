import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { fontWeight } from "@css/variables";
import { IStyledTagProps, TagSize } from "./tag.types";

export const StyledTag = styled.span<IStyledTagProps>`
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 4px;
    padding: 0 8px;
    font-size: 10px; // This needs to be tokenized
    ${(props) => getTagStyles(props as Required<IStyledTagProps>)}
`;

const getTagStyles = ({
    token,
    size,
    type,
    variant,
}: Required<IStyledTagProps>) => {
    const sizeStyles = css`
        height: ${size === "small" ? TagSize.small : TagSize.xs};
        font-weight: ${size === "small"
            ? fontWeight.fontBold
            : fontWeight.fontNormal};
    `;

    const tokenColors = {
        error: {
            text: token.color.text.textDanger,
            border: token.color.border.borderDanger,
            background: token.color.bg.fill.fillDanger,
            backgroundSubtler: token.color.bg.fill.fillDangerSubtler,
        },
        pending: {
            text: token.color.text.textCaution,
            border: token.color.border.borderCaution,
            background: token.color.bg.fill.fillCaution,
            backgroundSubtler: token.color.bg.fill.fillCautionSubtler,
        },
        success: {
            text: token.color.text.textSuccess,
            border: token.color.border.borderSuccess,
            background: token.color.bg.fill.fillSuccess,
            backgroundSubtler: token.color.bg.fill.fillSuccessSubtler,
        },
        info: {
            text: token.color.text.textInfo,
            border: token.color.border.borderInfo,
            background: token.color.bg.fill.fillInfo,
            backgroundSubtler: token.color.bg.fill.fillInfoSubtler,
        },
    };

    const variantStyles = {
        outlined: css`
            color: ${tokenColors[type].text};
            border: 1px solid ${tokenColors[type].border};
            background-color: ${tokenColors[type].backgroundSubtler};
        `,
        solid: css`
            color: ${token.color.text.textInverse};
            background-color: ${tokenColors[type].background};
        `,
        cornerStuck: css`
            color: ${token.color.text.textInverse};
            background-color: ${tokenColors[type].background};
            padding: 0 12px;
            border-radius: 8px 0 16px 0;
        `,
    };

    return css`
        ${sizeStyles};
        ${variantStyles[variant]}
    `;
};
