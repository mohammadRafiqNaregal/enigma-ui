import { notification, theme } from "antd";
import { styledNotificationClass } from "./toast.styles";
import { GlobalToastConfig, ToastConfig } from "./toast.types";

const DEFAULT_CONFIG = {
    maxCount: 3,
    placement: "top",
} as GlobalToastConfig;

notification.config(DEFAULT_CONFIG);

// TODO: add specific styles for each toast type
export class Toast {
    static success({ className = "", ...options }: ToastConfig) {
        const token = theme.getDesignToken();
        notification.success({
            className: ` ${styledNotificationClass(token)} ${className}`,
            ...options,
        });
    }

    static warning({ className = "", ...options }: ToastConfig) {
        const token = theme.getDesignToken();
        notification.warning({
            className: ` ${styledNotificationClass(token)} ${className}`,
            ...options,
        });
    }

    static error({ className = "", ...options }: ToastConfig) {
        const token = theme.getDesignToken();
        notification.error({
            className: ` ${styledNotificationClass(token)} ${className}`,
            ...options,
        });
    }

    static info({ className = "", ...options }: ToastConfig) {
        const token = theme.getDesignToken();
        notification.info({
            className: ` ${styledNotificationClass(token)} ${className}`,
            ...options,
        });
    }

    static custom({ className = "", ...options }: ToastConfig) {
        const token = theme.getDesignToken();
        notification.open({
            className: ` ${styledNotificationClass(token)} ${className}`,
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
