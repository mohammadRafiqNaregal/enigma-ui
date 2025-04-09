import { ReactNode } from "react";
import { InputProps as antdInputProps } from "antd";
import { Size, SizeKeys } from "@type/sizing";
import { ComponentStatus } from "@type/status";

export type StyledInputProps = {
    size?: Exclude<Size, Size.small>;
    hasPrefix?: boolean;
    hasSuffix?: boolean;
};

export interface InputProps extends Omit<antdInputProps, "size" | "status"> {
    size?: Exclude<SizeKeys, "small">;
    label?: string;
    helperText?: ReactNode;
    status?: Exclude<`${ComponentStatus}`, "warning">;
    wrapperClassName?: string;
}
