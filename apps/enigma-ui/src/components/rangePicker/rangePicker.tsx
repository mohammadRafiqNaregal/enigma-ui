import React, { forwardRef } from "react";
import { InputHelper } from "@components/inputHelper";
import { InputLabel } from "@components/inputLabel";
import { CalenderIcon } from "@assets/icons";
import { StyledRangePicker } from "./rangePicker.styles";
import { RangePickerProps, RangePickerRef } from "./rangePicker.types";

const helperTextMap = {
    error: "danger",
};

export const RangePicker = forwardRef(
    (
        {
            label,
            required,
            status = "",
            helperText,
            disabled,
            ...rest
        }: RangePickerProps,
        ref: RangePickerRef
    ) => {
        const isAllDisabled =
            disabled instanceof Array ? disabled.every(Boolean) : disabled;

        return (
            <>
                {label && <InputLabel required={required}>{label}</InputLabel>}
                <StyledRangePicker
                    ref={ref}
                    suffixIcon={<CalenderIcon width={16} height={16} />}
                    status={status}
                    disabled={disabled}
                    {...rest}
                ></StyledRangePicker>
                {helperText && (
                    <InputHelper
                        disabled={isAllDisabled}
                        type={helperTextMap[status] || status}
                    >
                        {helperText}
                    </InputHelper>
                )}
            </>
        );
    }
);

RangePicker.displayName = "RangePicker";
