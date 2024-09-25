import { ComponentPropsWithRef } from "react";
import { InputNumberProps as AntdInputNumberProps, InputNumber } from "antd";
import { SizeKeys } from "@type/sizing";

export interface InputNumberProps extends Omit<AntdInputNumberProps, "size"> {
    // Add any additional props
    size?: Exclude<SizeKeys, "small">;
    label?: string;
    helperText?: string;
}

export type InputRef = ComponentPropsWithRef<typeof InputNumber>["ref"];
