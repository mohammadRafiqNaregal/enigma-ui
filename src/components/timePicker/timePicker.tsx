import React, { forwardRef } from "react";
import { TimePicker as AntdTimepicker } from "antd";
import { TimePickerProps } from "./timePicker.types";

export const TimePicker = forwardRef(
    ({ size = "middle", ...rest }: TimePickerProps, ref) => {
        return <AntdTimepicker ref={ref} size={size} {...rest} />;
    }
);

TimePicker.displayName = "TimePicker";
