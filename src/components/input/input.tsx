import React, { forwardRef } from "react";
import { Input as AntdInput, InputRef } from "antd";
import { DescriptionBox as TextArea } from "@components/descriptionBox";
import { InputHelper } from "@components/inputHelper";
import { InputLabel } from "@components/inputLabel";
import { InputProps } from "./input.types";

const helperTextMap = {
    "": undefined,
    "error": "danger",
};

// Define the type for the compounded component
type CompoundedInputType = React.ForwardRefExoticComponent<
    // The compounded component's props are the union of the InputProps type and the InputRef type
    InputProps & React.RefAttributes<InputRef>
    // The compounded component also has a TextArea property that is of the same type as the DescriptionBox component
> & {
    TextArea: typeof TextArea;
};

const InternalInput = forwardRef<InputRef, InputProps>(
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

export const Input = InternalInput as CompoundedInputType;
InternalInput.displayName = "InternalInput";
Input.displayName = "Input";
// Add the antd TextArea component to the compounded input component
Input.TextArea = AntdInput.TextArea;
