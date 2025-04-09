import { TextAreaProps } from "antd/es/input";
import { SizeKeys } from "@type/sizing";
import { ComponentStatus } from "@type/status";

export type DescriptionBoxProps = Omit<TextAreaProps, "size" | "status"> & {
    label?: string;
    helperText?: string;
    required?: boolean;
    status?: Exclude<`${ComponentStatus}`, "warning">;
    size?: SizeKeys;
    wrapperClassName?: string;
};
