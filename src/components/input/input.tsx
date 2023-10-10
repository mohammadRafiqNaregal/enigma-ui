import React, { forwardRef } from "react";
import { Input as AntdInput, InputRef, theme } from "antd";
import { StyledCaption, StyledLabel } from "./input.styles";
import { InputProps } from "./input.types";

const helperTextMap = {
    "": undefined,
    "error": "danger",
};

export const Input = forwardRef<InputRef, InputProps>(({ ...rest }, ref) => {
    const { label, helperText, status = "" } = rest;
    const { token } = theme.useToken();

    // delete to stop propogating them as html-tags
    delete rest["helperText"];
    delete rest["label"];

    return (
        <div>
            {label && <StyledLabel token={token}>{label}</StyledLabel>}
            <AntdInput ref={ref} {...rest} />
            {helperText && (
                <StyledCaption caption type={helperTextMap[status] || status}>
                    {helperText}
                </StyledCaption>
            )}
        </div>
    );
});

Input.displayName = "Input";
