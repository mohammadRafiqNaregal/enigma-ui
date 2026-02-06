import { ReactNode } from "react";
import { ArgsProps } from "antd/es/notification";

export type { GlobalConfigProps as GlobalToastConfig } from "antd/es/notification/interface";

export enum ToastType {
    ERROR = "error",
    INFO = "info",
    WARNING = "warning",
    SUCCESS = "success",
    CUSTOM = "custom",
    PRIMARY = "primary",
}

export type ToastConfig = {
    providerId?: string;
    content?: ReactNode;
    icon?: ReactNode;
    className?: string;
    closable?: boolean;
} & Pick<
    ArgsProps,
    "onClose" | "onClick" | "placement" | "style" | "props" | "key" | "duration"
>;
