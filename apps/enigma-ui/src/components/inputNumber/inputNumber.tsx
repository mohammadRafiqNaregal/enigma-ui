import React, { forwardRef, useRef, useImperativeHandle } from "react";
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
        const inputRef = useRef() as React.MutableRefObject<HTMLInputElement>;
        useImperativeHandle(ref, () => inputRef.current);
        return (
            <div>
                {label && (
                    <InputLabel
                        required={required}
                        onClick={() => inputRef.current.focus()}
                    >
                        {label}
                    </InputLabel>
                )}
                <StyledInputNumber
                    ref={inputRef}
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
