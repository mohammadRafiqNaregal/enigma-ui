import { InputNumberProps as AntdInputNumberProps } from "antd";

export interface InputNumberProps extends AntdInputNumberProps {
    // Add any additional props
    label?: string;
    helperText?: string;
}
