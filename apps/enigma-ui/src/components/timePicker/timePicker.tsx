import React, { forwardRef } from "react";
import { TimePicker as AntdTimepicker } from "antd";
import { Size } from "@type/sizing";
import { InputHelper } from "@components/inputHelper";
import { InputLabel } from "@components/inputLabel";
import { ClockIcon } from "@assets/icons";
import { antdStatusMap, helperTextMap } from "@constants/input";
import { TimePickerProps } from "./timePicker.types";

export const TimePicker = forwardRef(
    (
        {
            size = "medium",
            required,
            label,
            helperText,
            status = "default",
            disabled = false,
            wrapperClassName,
            ...rest
        }: TimePickerProps,
        ref
    ) => {
        return (
            <div className={wrapperClassName}>
                {label && <InputLabel required={required}>{label}</InputLabel>}
                <AntdTimepicker
                    ref={ref}
                    size={Size[size]}
                    required={required}
                    disabled={disabled}
                    status={antdStatusMap[status]}
                    {...rest}
                    suffixIcon={<ClockIcon width={16} height={16} />}
                />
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

TimePicker.displayName = "TimePicker";
