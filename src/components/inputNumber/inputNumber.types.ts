import { ComponentPropsWithRef } from "react";
import { InputNumberProps as AntdInputNumberProps, InputNumber } from "antd";

export interface InputNumberProps extends AntdInputNumberProps {
    // Add any additional props
    label?: string;
    helperText?: string;
}

export type InputRef = ComponentPropsWithRef<typeof InputNumber>["ref"];
