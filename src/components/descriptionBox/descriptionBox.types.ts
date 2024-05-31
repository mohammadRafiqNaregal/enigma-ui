import { TextAreaProps } from "antd/es/input";

export type DescriptionBoxProps = TextAreaProps & {
    label?: string;
    helperText?: string;
    required?: boolean;
};
