import { InputProps as antdInputProps } from "antd";
import { Size, SizeKeys } from "@type/sizing";

export type StyledInputProps = {
    size?: Exclude<Size, Size.small>;
    hasPrefix?: boolean;
    hasSuffix?: boolean;
};

export interface InputProps extends Omit<antdInputProps, "size"> {
    size?: Exclude<SizeKeys, "small">;
    label?: string;
    helperText?: string;
}
