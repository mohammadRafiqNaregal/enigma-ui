import { TimePickerProps as AntdTimePickerProps } from "antd";
import { SizeKeys } from "@type/sizing";

export interface TimePickerProps
    extends Omit<AntdTimePickerProps, "suffixIcon" | "size"> {
    size?: SizeKeys;
}
