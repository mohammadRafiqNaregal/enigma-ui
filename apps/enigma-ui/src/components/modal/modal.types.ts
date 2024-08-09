import { ModalProps as AntdModalProps } from "antd";
import { SizeKeys } from "@type/sizing";

export interface ModalProps extends Omit<AntdModalProps, "size"> {
    // Add any additional props
    size?: SizeKeys;
}
