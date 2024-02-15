import { TimePickerProps as AntdTimePickerProps } from "antd";

export type TimePickerProps = Omit<AntdTimePickerProps, "suffixIcon">;
