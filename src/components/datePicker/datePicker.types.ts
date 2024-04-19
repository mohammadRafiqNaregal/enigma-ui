import { ComponentPropsWithRef } from "react";
import { DatePickerProps as AntdDatePickerProps, DatePicker } from "antd";

export type DatePickerProps = Omit<
    AntdDatePickerProps,
    "picker" | "suffixIcon"
> & {
    // Add any additional props
    popupClassName?: string;
    showNow?: boolean;
    showToday?: boolean;
    showTime?: boolean;
    picker?: Exclude<AntdDatePickerProps["picker"], "time">;
    label?: string;
    helperText?: string;
    required?: boolean;
};

export type { CellRenderInfo } from "rc-picker/es/interface";

export type DatePickerRef = ComponentPropsWithRef<typeof DatePicker>["ref"];
