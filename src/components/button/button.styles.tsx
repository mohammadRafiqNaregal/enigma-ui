import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { Button } from "antd";
import { ButtonProps } from "./button.types";

const buttonCSS = (size) => {
    switch (size) {
        case "medium":
            return css`
                height: 36px;
            `;
        case "regular":
            return css`
                height: 32px;
            `;
        default:
            return css``; // Default to an empty CSS block
    }
};

export const StyledButton = styled(Button)<ButtonProps>`
    box-shadow: none;
    ${({ size }) => buttonCSS(size)}
`;
