import React, { forwardRef } from "react";
import { theme } from "antd";
import { StyledCaption, StyledLabel } from "@components/input/input.styles";
import { StyledInputNumber } from "./inputNumber.styles";
import { InputNumberProps } from "./inputNumber.types";

const helperTextMap = {
    "": undefined,
    "error": "danger",
};

export const InputNumber = forwardRef<HTMLInputElement, InputNumberProps>(
    ({ label, helperText, status = "", ...rest }, ref) => {
        const { token } = theme.useToken();

        return (
            <div>
                {label && <StyledLabel token={token}>{label}</StyledLabel>}
                <StyledInputNumber ref={ref} status={status} {...rest} />
                {helperText && (
                    <StyledCaption
                        caption
                        type={helperTextMap[status] || status}
                    >
                        {helperText}
                    </StyledCaption>
                )}
            </div>
        );
    }
);

InputNumber.displayName = "InputNumber";
