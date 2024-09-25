import { SpinProps as antdLoaderProps } from "antd";
import { SizeKeys } from "@type/sizing";

export interface LoaderProps extends Omit<antdLoaderProps, "size"> {
    size: SizeKeys;
}
