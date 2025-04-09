import React, { forwardRef, useRef, useImperativeHandle } from "react";
import { Size } from "@type/sizing";
import { InputHelper } from "@components/inputHelper";
import { InputLabel } from "@components/inputLabel";
import { antdStatusMap, helperTextMap } from "@constants/input";
import {
    StyledInputNumber,
    StyledInputNumberWrapper,
} from "./inputNumber.styles";
import { InputNumberProps, InputRef } from "./inputNumber.types";

export const InputNumber = forwardRef(
    (
        {
            label,
            helperText,
            status = "default",
            required,
            size = "medium",
            formatter,
            wrapperClassName,
            ...rest
        }: InputNumberProps,
        ref: InputRef
    ) => {
        const inputRef = useRef() as React.MutableRefObject<HTMLInputElement>;
        const inputType = formatter ? "text" : "number";

        useImperativeHandle(ref, () => inputRef.current);

        return (
            <StyledInputNumberWrapper className={wrapperClassName}>
                {label && (
                    <InputLabel
                        required={required}
                        onClick={() => inputRef.current.focus()}
                    >
                        {label}
                    </InputLabel>
                )}
                <StyledInputNumber
                    type={inputType}
                    size={Size[size]}
                    ref={inputRef}
                    status={antdStatusMap[status]}
                    required={required}
                    formatter={formatter}
                    {...rest}
                />
                {helperText && (
                    <InputHelper type={helperTextMap[status] || status}>
                        {helperText}
                    </InputHelper>
                )}
            </StyledInputNumberWrapper>
        );
    }
);

InputNumber.displayName = "InputNumber";
