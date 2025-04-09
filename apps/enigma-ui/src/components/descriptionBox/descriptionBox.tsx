import React, { forwardRef } from "react";
import { TextAreaRef } from "antd/es/input/TextArea";
import { Size } from "@type/sizing";
import { Input } from "@components/input";
import { InputHelper } from "@components/inputHelper";
import { InputLabel } from "@components/inputLabel";
import { antdStatusMap, helperTextMap } from "@constants/input";
import { DescriptionBoxProps } from "./descriptionBox.types";
import { StyledDescriptionBoxWrapper } from "./descriptionBox.styles";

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
            <StyledDescriptionBoxWrapper className={wrapperClassName}>
                {label && <InputLabel required={required}>{label}</InputLabel>}
                <TextArea
                    ref={ref}
                    size={Size[size]}
                    status={antdStatusMap[status]}
                    {...rest}
                />
                {helperText && (
                    <InputHelper type={helperTextMap[status] || status}>
                        {helperText}
                    </InputHelper>
                )}
            </StyledDescriptionBoxWrapper>
        );
    }
);

DescriptionBox.displayName = "DescriptionBox";
