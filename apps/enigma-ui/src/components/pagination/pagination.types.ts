import { PaginationProps as AntdPaginationProps } from "antd";
import { SizeKeys } from "@type/sizing";

export interface PaginationProps extends Omit<AntdPaginationProps, "size"> {
    // Add any additional props
    size?: Exclude<SizeKeys, "large">;
}
