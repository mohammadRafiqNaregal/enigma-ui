import { ComponentPropsWithRef, ReactNode } from "react";
import { InputNumberProps as AntdInputNumberProps, InputNumber } from "antd";
import { SizeKeys } from "@type/sizing";
import { InputProps } from "@components/input/input.types";

export interface InputNumberProps
    extends Omit<AntdInputNumberProps, "size" | "status"> {
    size?: Exclude<SizeKeys, "small">;
    label?: string;
    helperText?: ReactNode;
    status?: InputProps["status"];
    wrapperClassName?: string;
}

export type InputRef = ComponentPropsWithRef<typeof InputNumber>["ref"];
