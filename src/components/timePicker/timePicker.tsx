import React, { forwardRef } from "react";
import { TimePicker as AntdTimepicker } from "antd";
import { ClockIcon } from "@src/assets/icons";
import { TimePickerProps } from "./timePicker.types";

export const TimePicker = forwardRef(
    ({ size = "middle", ...rest }: TimePickerProps, ref) => {
        return (
            <AntdTimepicker
                ref={ref}
                size={size}
                {...rest}
                suffixIcon={<ClockIcon width={16} height={16} />}
            />
        );
    }
);

TimePicker.displayName = "TimePicker";
