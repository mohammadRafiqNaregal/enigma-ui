import { TextAreaProps } from "antd/es/input";
import { SizeKeys } from "@type/sizing";

export type DescriptionBoxProps = Omit<TextAreaProps, "size"> & {
    label?: string;
    helperText?: string;
    required?: boolean;
    size?: SizeKeys;
};
