import styled from "@emotion/styled";
import { css } from "@emotion/react";
import { FontWeights, StyledTitleProps } from "./typography.types";
import { getTextColorFromToken } from "./utils";

const getFontColor = ({ type, token, disabled }: StyledTitleProps) => {
    return getTextColorFromToken(type, token, disabled);
};

const disabledStyles = css`
    user-select: none;
    cursor: not-allowed;
`;

const getBasicStyles = ({ token, type, disabled }: StyledTitleProps) => {
    return css`
        font-family: ${token.fontFamily};

        mark {
            background-color: ${token.color.border.borderCaution};
            padding: 0px;
        }

        color: ${getFontColor({ type, token, disabled })};
        font-weight: ${FontWeights.medium};
        ${disabled && disabledStyles}
    `;
};

export const H1 = styled.h1<StyledTitleProps>`
    font-size: 32px;
    line-height: 135%;
    ${({ token, type, disabled }) => getBasicStyles({ token, type, disabled })};
`;

export const H2 = styled.h2<StyledTitleProps>`
    font-size: 24px;
    line-height: 155%;
    ${({ token, type, disabled }) => getBasicStyles({ token, type, disabled })};
`;

export const H3 = styled.h3<StyledTitleProps>`
    font-size: 20px;
    line-height: 155%;
    ${({ token, type, disabled }) => getBasicStyles({ token, type, disabled })};
`;

export const H4 = styled.h4<StyledTitleProps>`
    font-size: 16px;
    line-height: 155%;
    ${({ token, type, disabled }) => getBasicStyles({ token, type, disabled })};
`;

export const H5 = styled.h5<StyledTitleProps>`
    font-size: 14px;
    line-height: 155%;
    ${({ token, type, disabled }) => getBasicStyles({ token, type, disabled })};
`;

export const H6 = styled.h6<StyledTitleProps>`
    font-size: 12px;
    line-height: 155%;
    ${({ token, type, disabled }) => getBasicStyles({ token, type, disabled })};
`;
