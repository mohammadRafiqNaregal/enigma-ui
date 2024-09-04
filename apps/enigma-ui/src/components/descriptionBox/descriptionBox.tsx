import React, { forwardRef } from "react";
import { TextAreaRef } from "antd/es/input/TextArea";
import { Size } from "@type/sizing";
import { Input } from "@components/input";
import { InputHelper } from "@components/inputHelper";
import { InputLabel } from "@components/inputLabel";
import { DescriptionBoxProps } from "./descriptionBox.types";

const helperTextMap = {
    "": undefined,
    "error": "danger",
};

const { TextArea } = Input;
export const DescriptionBox = forwardRef<TextAreaRef, DescriptionBoxProps>(
    (
        { label, required, status = "", size = "medium", helperText, ...rest },
        ref
    ) => {
        return (
            <>
                {label && <InputLabel required={required}>{label}</InputLabel>}
                <TextArea
                    ref={ref}
                    size={Size[size]}
                    status={status}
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

DescriptionBox.displayName = "DescriptionBox";
