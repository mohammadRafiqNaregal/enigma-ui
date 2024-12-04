import { SwitchProps } from "antd";
import { SizeKeys } from "@type/sizing";

export interface ToggleProps extends Omit<SwitchProps, "size"> {
    size?: Exclude<SizeKeys, "large">;
}
