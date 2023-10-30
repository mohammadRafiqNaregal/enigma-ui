import React from "react";
import { Modal as AntdModal, ButtonProps } from "antd";
import type { DialogProps } from "rc-dialog";
import ModalStyles from "./modal.module.scss";
import { ModalProps } from "./modal.types";

const DEFAULT_FOOTER_BUTTON_PROPS: ButtonProps = {
    size: "large",
    className: ModalStyles["default-button-style"],
};

const DEFAULT_CLASSNAMES: Omit<
    NonNullable<DialogProps["classNames"]>,
    "wrapper"
> = {
    footer: ModalStyles["default-footer-style"],
};

export const Modal: React.FC<ModalProps> = ({
    children,
    okText = "Confirm",
    cancelText = "Cancel",
    classNames,
    ...rest
}) => {
    const okButtonProps = {
        ...DEFAULT_FOOTER_BUTTON_PROPS,
        ...rest.okButtonProps,
    };

    const cancelButtonProps = {
        ...DEFAULT_FOOTER_BUTTON_PROPS,
        ...rest.cancelButtonProps,
    };

    return (
        <AntdModal
            {...rest}
            okText={okText}
            cancelText={cancelText}
            okButtonProps={okButtonProps}
            cancelButtonProps={cancelButtonProps}
            classNames={{ ...DEFAULT_CLASSNAMES, ...classNames }}
        >
            {children}
        </AntdModal>
    );
};
