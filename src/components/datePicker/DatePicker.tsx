import React, { forwardRef } from "react";
import { StyledDatePicker } from "./DatePicker.styles";
import { DatePickerProps, DatePickerRef } from "./DatePicker.types";
import { useDatePicker } from "./useDatePicker";

export const DatePicker = forwardRef(
    ({ cellRender, ...rest }: DatePickerProps, ref: DatePickerRef) => {
        const { defaultDateCellRenderer } = useDatePicker();

        return (
            <StyledDatePicker
                ref={ref}
                cellRender={defaultDateCellRenderer || cellRender}
                {...rest}
            ></StyledDatePicker>
        );
    }
);

DatePicker.displayName = "DatePicker";
