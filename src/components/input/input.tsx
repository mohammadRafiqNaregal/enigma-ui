import React, { forwardRef } from "react";
import { Input as AntdInput, InputRef, theme } from "antd";
import { StyledCaption, StyledLabel } from "./input.styles";
import { InputProps } from "./input.types";

const helperTextMap = {
    "": undefined,
    "error": "danger",
};

export const Input = forwardRef<InputRef, InputProps>(
    ({ label, helperText, status = "", ...rest }, ref) => {
        const { token } = theme.useToken();

        return (
            <>
                {label && <StyledLabel token={token}>{label}</StyledLabel>}

                <AntdInput ref={ref} status={status} {...rest} />

                {helperText && (
                    <StyledCaption
                        caption
                        type={helperTextMap[status] || status}
                    >
                        {helperText}
                    </StyledCaption>
                )}
            </>
        );
    }
);

Input.displayName = "Input";
