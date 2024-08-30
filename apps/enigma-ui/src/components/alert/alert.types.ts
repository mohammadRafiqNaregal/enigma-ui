import { AlertProps as AntdAlertProps } from "antd";

export interface AlertProps extends AntdAlertProps {
    // Add any additional props
    actionPlacement?: "bottom" | "right";
}
