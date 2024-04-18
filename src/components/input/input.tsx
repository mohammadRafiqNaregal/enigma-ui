import React, { forwardRef } from "react";
import { Input as AntdInput, InputRef } from "antd";
import { InputHelper } from "@components/inputHelper";
import { InputLabel } from "@components/inputLabel";
import { InputProps } from "./input.types";

const helperTextMap = {
    "": undefined,
    "error": "danger",
};

export const Input = forwardRef<InputRef, InputProps>(
    ({ label, helperText, status = "", required, ...rest }, ref) => {
        return (
            <>
                {label && <InputLabel required={required}>{label}</InputLabel>}

                <AntdInput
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
            </>
        );
    }
);

Input.displayName = "Input";
