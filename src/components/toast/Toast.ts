import { notification } from "antd";
import { GlobalToastConfig, ToastConfig } from "./Toast.types";

const DEFAULT_CONFIG = {
    maxCount: 3,
    placement: "top",
} as GlobalToastConfig;

notification.config(DEFAULT_CONFIG);

// TODO: add specific styles for each toast type
export class Toast {
    static success(options: ToastConfig) {
        notification.success(options);
    }

    static warning(options: ToastConfig) {
        notification.warning(options);
    }

    static error(options: ToastConfig) {
        notification.error(options);
    }

    static info(options: ToastConfig) {
        notification.info(options);
    }

    static custom(options: ToastConfig) {
        notification.open(options);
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
