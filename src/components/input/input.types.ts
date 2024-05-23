import { InputProps as antdInputProps } from "antd";
import { Size } from "@src/types";

export type StyledInputProps = {
    size?: keyof typeof Size;
    hasPrefixOrSuffix: boolean;
};

export interface InputProps extends antdInputProps {
    label?: string;
    helperText?: string;
}
