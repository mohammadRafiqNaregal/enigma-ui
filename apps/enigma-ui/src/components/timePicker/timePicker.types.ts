import { TimePickerProps as AntdTimePickerProps } from "antd";
import { SizeKeys } from "@type/sizing";
import { ComponentStatus } from "@type/status";

export interface TimePickerProps
    extends Omit<AntdTimePickerProps, "suffixIcon" | "size" | "status"> {
    size?: Exclude<SizeKeys, "small">;
    label?: string;
    helperText?: string;
    status?: Exclude<`${ComponentStatus}`, "warning">;
    wrapperClassName?: string;
}
