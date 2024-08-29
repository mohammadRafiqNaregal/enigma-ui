import React, { forwardRef } from "react";
import { TimePicker as AntdTimepicker } from "antd";
import { Size } from "@type/sizing";
import { ClockIcon } from "@assets/icons";
import { TimePickerProps } from "./timePicker.types";

export const TimePicker = forwardRef(
    ({ size = "medium", ...rest }: TimePickerProps, ref) => {
        return (
            <AntdTimepicker
                ref={ref}
                size={Size[size]}
                {...rest}
                suffixIcon={<ClockIcon width={16} height={16} />}
            />
        );
    }
);

TimePicker.displayName = "TimePicker";
