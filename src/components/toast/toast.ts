import { notification } from "antd";
import { styledNotificationClass } from "./toast.styles";
import { GlobalToastConfig, ToastConfig } from "./toast.types";

const DEFAULT_CONFIG = {
    maxCount: 3,
    placement: "top",
} as GlobalToastConfig;

notification.config(DEFAULT_CONFIG);

// TODO: add specific styles for each toast type
export class Toast {
    static success({ className, ...options }: ToastConfig) {
        notification.success({
            className: `${styledNotificationClass} ${className}`,
            ...options,
        });
    }

    static warning({ className, ...options }: ToastConfig) {
        notification.warning({
            className: `${styledNotificationClass} ${className}`,
            ...options,
        });
    }

    static error({ className, ...options }: ToastConfig) {
        notification.error({
            className: `${styledNotificationClass} ${className}`,
            ...options,
        });
    }

    static info({ className, ...options }: ToastConfig) {
        notification.info({
            className: `${styledNotificationClass} ${className}`,
            ...options,
        });
    }

    static custom({ className, ...options }: ToastConfig) {
        notification.open({
            className: `${styledNotificationClass} ${className}`,
            ...options,
        });
    }

    static destroy(key?: string) {
        notification.destroy(key);
    }

    static setDefaults(options: GlobalToastConfig) {
        notification.config({
            ...DEFAULT_CONFIG,
            ...options,
        });
    }
}
