import { SwitchProps as AntdSwitchProps } from "antd";
import { SizeKeys } from "@type/sizing";

export interface SwitchProps extends Omit<AntdSwitchProps, "size"> {
    size?: Exclude<SizeKeys, "large">;
}
