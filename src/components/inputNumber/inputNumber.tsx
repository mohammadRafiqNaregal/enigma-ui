import React, { forwardRef } from "react";
import { InputHelper } from "@components/inputHelper";
import { InputLabel } from "@components/inputLabel";
import { StyledInputNumber } from "./inputNumber.styles";
import { InputNumberProps, InputRef } from "./inputNumber.types";

const helperTextMap = {
    "": undefined,
    "error": "danger",
};

export const InputNumber = forwardRef(
    (
        { label, helperText, status = "", required, ...rest }: InputNumberProps,
        ref: InputRef
    ) => {
        return (
            <div>
                {label && <InputLabel required={required}>{label}</InputLabel>}
                <StyledInputNumber
                    ref={ref}
                    status={status}
                    required={required}
                    {...rest}
                />
                {helperText && (
                    <InputHelper type={helperTextMap[status] || status}>
                        {helperText}
                    </InputHelper>
                )}
            </div>
        );
    }
);

InputNumber.displayName = "InputNumber";
