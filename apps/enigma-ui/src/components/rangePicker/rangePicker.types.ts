import { ComponentPropsWithRef } from "react";
import { DatePicker } from "antd";
import { SizeKeys } from "@type/sizing";
import { ComponentStatus } from "@type/status";

export type RangePickerProps = Omit<
    ComponentPropsWithRef<typeof DatePicker.RangePicker>,
    "size" | "status"
> & {
    showTime?: boolean;
    label?: string;
    helperText?: string;
    size?: Exclude<SizeKeys, "small">;
    status?: Exclude<`${ComponentStatus}`, "warning">;
    wrapperClassName?: string;
};

export type RangePickerRef = RangePickerProps["ref"];
