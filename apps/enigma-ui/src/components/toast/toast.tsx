import React from "react";
import { notification } from "antd";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import {
    styledNotificationWrapper,
    StyledNotificationContent,
    StyledCloseButton,
    getIcon,
    closeButtonClass,
} from "./toast.styles";
import { GlobalToastConfig, ToastType, ToastConfig } from "./toast.types";

const DEFAULT_CONFIG = {
    maxCount: 3,
    placement: "top",
} as GlobalToastConfig;

notification.config(DEFAULT_CONFIG);

export class Toast {
    static success(config: ToastConfig) {
        Toast.open(ToastType.SUCCESS, config);
    }

    static warning(config: ToastConfig) {
        Toast.open(ToastType.WARNING, config);
    }

    static error(config: ToastConfig) {
        Toast.open(ToastType.ERROR, config);
    }

    static info(config: ToastConfig) {
        Toast.open(ToastType.INFO, config);
    }

    static primary(config: ToastConfig) {
        Toast.open(ToastType.PRIMARY, config);
    }

    static custom(config: ToastConfig) {
        Toast.open(ToastType.CUSTOM, config);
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

    private static open(
        type: ToastType,
        {
            className,
            providerId,
            content,
            icon,
            closable = true,
            ...rest
        }: ToastConfig
    ) {
        const token = useEnigmaToken.getDesignToken(providerId);
        notification.open({
            message: "",
            className: styledNotificationWrapper(token, type),
            description: (
                <StyledNotificationContent
                    token={token}
                    type={type}
                    className={className}
                >
                    {content}
                </StyledNotificationContent>
            ),
            closeIcon: (
                <StyledCloseButton
                    color={token.color.icon.default}
                    className={closeButtonClass}
                />
            ),
            icon: icon ?? getIcon(token, type),
            closable,
            ...rest,
        });
    }
}
