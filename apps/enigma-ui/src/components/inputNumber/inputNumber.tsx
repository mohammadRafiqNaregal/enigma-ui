import React, { forwardRef, useRef, useImperativeHandle } from "react";
import { Size } from "@type/sizing";
import { HelperText } from "@components/helperText";
import { InputLabel } from "@components/inputLabel";
import { antdStatusMap, helperTextMap } from "@constants/input";
import { StyledInputNumber } from "./inputNumber.styles";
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
            <div className={wrapperClassName}>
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
                    <HelperText type={helperTextMap[status] || status}>
                        {helperText}
                    </HelperText>
                )}
            </div>
        );
    }
);

InputNumber.displayName = "InputNumber";
