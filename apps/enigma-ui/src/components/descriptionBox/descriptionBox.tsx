import React, { forwardRef } from "react";
import { TextAreaRef } from "antd/es/input/TextArea";
import { Size } from "@type/sizing";
import { Input } from "@components/input";
import { HelperText } from "@components/helperText";
import { InputLabel } from "@components/inputLabel";
import { antdStatusMap, helperTextMap } from "@constants/input";
import { DescriptionBoxProps } from "./descriptionBox.types";

const { TextArea } = Input;
export const DescriptionBox = forwardRef<TextAreaRef, DescriptionBoxProps>(
    (
        {
            label,
            required,
            status = "",
            size = "medium",
            helperText,
            wrapperClassName,
            ...rest
        },
        ref
    ) => {
        return (
            <div className={wrapperClassName}>
                {label && <InputLabel required={required}>{label}</InputLabel>}
                <TextArea
                    ref={ref}
                    size={Size[size]}
                    status={antdStatusMap[status]}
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

DescriptionBox.displayName = "DescriptionBox";
