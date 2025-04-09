import { ComponentPropsWithRef } from "react";
import { DatePickerProps as AntdDatePickerProps, DatePicker } from "antd";
import { SizeKeys } from "@type/sizing";
import { ComponentStatus } from "@type/status";

export type DatePickerProps = Omit<
    AntdDatePickerProps,
    "picker" | "size" | "status"
> & {
    // Add any additional props
    picker?: Exclude<AntdDatePickerProps["picker"], "time">;
    showTime?: boolean;
    label?: string;
    helperText?: string;
    size?: Exclude<SizeKeys, "small">;
    status?: Exclude<`${ComponentStatus}`, "warning">;
    wrapperClassName?: string;
};

export type { CellRenderInfo } from "rc-picker/es/interface";

export type DatePickerRef = ComponentPropsWithRef<typeof DatePicker>["ref"];
