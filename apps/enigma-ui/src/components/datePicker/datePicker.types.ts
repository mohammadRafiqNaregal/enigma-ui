import { ComponentPropsWithRef } from "react";
import { DatePickerProps as AntdDatePickerProps, DatePicker } from "antd";
import { SizeKeys } from "@type/sizing";

export type DatePickerProps = Omit<AntdDatePickerProps, "picker" | "size"> & {
    // Add any additional props
    picker?: Exclude<AntdDatePickerProps["picker"], "time">;
    showTime?: boolean;
    label?: string;
    helperText?: string;
    size?: SizeKeys;
};

export type { CellRenderInfo } from "rc-picker/es/interface";

export type DatePickerRef = ComponentPropsWithRef<typeof DatePicker>["ref"];
