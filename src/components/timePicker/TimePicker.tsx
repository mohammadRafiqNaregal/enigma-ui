import React, { forwardRef } from "react";
import { TimePicker as AntdTimepicker } from "antd";
import { TimePickerProps } from "./TimePicker.types";

export const TimePicker = forwardRef(
    ({ size = "middle", suffixIcon = "", ...rest }: TimePickerProps, ref) => {
        return (
            <AntdTimepicker
                ref={ref}
                size={size}
                suffixIcon={suffixIcon}
                {...rest}
            />
        );
    }
);

TimePicker.displayName = "TimePicker";
