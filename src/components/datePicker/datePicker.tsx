import React, { forwardRef } from "react";
import { CalenderIcon } from "@src/assets/icons";
import { StyledDatePicker } from "./datePicker.styles";
import { DatePickerProps, DatePickerRef } from "./datePicker.types";
import { useDatePicker } from "./useDatePicker";

export const DatePicker = forwardRef(
    ({ cellRender, ...rest }: DatePickerProps, ref: DatePickerRef) => {
        const { defaultDateCellRenderer } = useDatePicker();

        return (
            //@ts-expect-error Rohit will check this
            <StyledDatePicker
                ref={ref}
                suffixIcon={<CalenderIcon width={16} height={16} />}
                cellRender={defaultDateCellRenderer || cellRender}
                {...rest}
            ></StyledDatePicker>
        );
    }
);

DatePicker.displayName = "DatePicker";
