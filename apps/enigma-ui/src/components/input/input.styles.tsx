import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { Size } from "@type/sizing";
import { StyledInputProps } from "./input.types";

const getSizeBasedStyle = ({ size, hasPrefixOrSuffix }: StyledInputProps) => {
    // This next step is required because antd adds extra padding-left on input container when prefix/suffix is present.
    // Which creates unwanted space between prefix/suffix and input.
    // Setting it to zero and only have antd's padding for better view.
    const paddingLeft = hasPrefixOrSuffix ? 0 : "12px";

    switch (size) {
        case Size.small:
            return css`
                padding: 4px 12px 4px ${paddingLeft} !important;
            `;
        case Size.large:
        case Size.middle:
        default:
            return css`
                padding: 7px 12px 7px ${paddingLeft} !important;
            `;
    }
};

// Removing all the block padding in input container of antd.
// As we are adding our own custom padding, antd's padding creates additional unwanted space and handling.
export const StyledInputContainer = styled.span<StyledInputProps>`
    & * {
        padding-block: 0;
    }

    & input {
        ${(props) => getSizeBasedStyle(props)}
    }

    display: inline-block;
    width: 100%;
`;
