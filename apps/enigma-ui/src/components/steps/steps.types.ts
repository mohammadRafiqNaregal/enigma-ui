import { StepsProps as AntdStepsProps } from "antd";
import { SizeKeys } from "@type/sizing";

export interface StepsProps extends Omit<AntdStepsProps, "size"> {
    showProgressIcon?: boolean;
    size?: Exclude<SizeKeys, "large">;
}
