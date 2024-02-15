import { ModalProps as antdModalProps } from "antd";

export interface ModalProps extends Omit<antdModalProps, "closeIcon"> {
    // Add any additional props
}
