import { SwitchProps as AntdSwitchProps } from "antd";
import { SizeKeys } from "@type/sizing";

export interface ToggleProps extends Omit<AntdSwitchProps, "size"> {
    size?: Exclude<SizeKeys, "large">;
}
