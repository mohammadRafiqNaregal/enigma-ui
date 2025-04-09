import React, { forwardRef } from "react";
import { Size } from "@type/sizing";
import { InputHelper } from "@components/inputHelper";
import { InputLabel } from "@components/inputLabel";
import { CalenderIcon } from "@assets/icons";
import { antdStatusMap, helperTextMap } from "@constants/input";
import { StyledDatePicker } from "./datePicker.styles";
import { DatePickerProps, DatePickerRef } from "./datePicker.types";

export const DatePicker = forwardRef(
    (
        {
            label,
            required,
            status = "default",
            helperText,
            disabled,
            size = "medium",
            wrapperClassName,
            ...rest
        }: DatePickerProps,
        ref: DatePickerRef
    ) => {
        return (
            <div className={wrapperClassName}>
                {label && <InputLabel required={required}>{label}</InputLabel>}
                <StyledDatePicker
                    ref={ref}
                    suffixIcon={<CalenderIcon width={16} height={16} />}
                    status={antdStatusMap[status]}
                    disabled={disabled}
                    size={Size[size]}
                    {...rest}
                ></StyledDatePicker>
                {helperText && (
                    <InputHelper
                        type={helperTextMap[status] || status}
                        disabled={disabled}
                    >
                        {helperText}
                    </InputHelper>
                )}
            </div>
        );
    }
);

DatePicker.displayName = "DatePicker";
