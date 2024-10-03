import React, { forwardRef } from "react";
import { InputHelper } from "@components/inputHelper";
import { InputLabel } from "@components/inputLabel";
import { CalenderIcon } from "@assets/icons";
import { StyledDatePicker } from "./datePicker.styles";
import { DatePickerProps, DatePickerRef } from "./datePicker.types";

const helperTextMap = {
    error: "danger",
};

export const DatePicker = forwardRef(
    (
        {
            label,
            required,
            status = "",
            helperText,
            disabled,
            ...rest
        }: DatePickerProps,
        ref: DatePickerRef
    ) => {
        return (
            <>
                {label && <InputLabel required={required}>{label}</InputLabel>}
                <StyledDatePicker
                    ref={ref}
                    suffixIcon={<CalenderIcon width={16} height={16} />}
                    status={status}
                    disabled={disabled}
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
            </>
        );
    }
);

DatePicker.displayName = "DatePicker";
