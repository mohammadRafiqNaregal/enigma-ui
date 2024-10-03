import { ComponentPropsWithRef } from "react";
import { DatePicker } from "antd";
import { SizeKeys } from "@type/sizing";

export type RangePickerProps = Omit<
    ComponentPropsWithRef<typeof DatePicker.RangePicker>,
    "size"
> & {
    showTime?: boolean;
    label?: string;
    helperText?: string;
    size?: SizeKeys;
};

export type RangePickerRef = RangePickerProps["ref"];
