import React, { forwardRef } from "react";
import { InputHelper } from "@components/inputHelper";
import { InputLabel } from "@components/inputLabel";
import { CalenderIcon } from "@src/assets/icons";
import { StyledDatePicker } from "./datePicker.styles";
import { DatePickerProps, DatePickerRef } from "./datePicker.types";
import { useDatePicker } from "./useDatePicker";

const helperTextMap = {
    "": undefined,
    "error": "danger",
};

export const DatePicker = forwardRef(
    (
        {
            cellRender,
            label,
            required,
            status = "",
            helperText,
            ...rest
        }: DatePickerProps,
        ref: DatePickerRef
    ) => {
        const { defaultDateCellRenderer } = useDatePicker();
        return (
            <>
                {label && <InputLabel required={required}>{label}</InputLabel>}
                <StyledDatePicker
                    ref={ref}
                    suffixIcon={<CalenderIcon width={16} height={16} />}
                    cellRender={defaultDateCellRenderer || cellRender}
                    {...rest}
                ></StyledDatePicker>
                {helperText && (
                    <InputHelper type={helperTextMap[status] || status}>
                        {helperText}
                    </InputHelper>
                )}
            </>
        );
    }
);

DatePicker.displayName = "DatePicker";
