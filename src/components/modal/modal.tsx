import React from "react";
import { ButtonProps } from "antd";
import type { DialogProps } from "rc-dialog";
import { StyledModal } from "./modal.styles";
import { ModalProps } from "./modal.types";

const DEFAULT_FOOTER_BUTTON_PROPS: ButtonProps = {
    size: "large",
    className: "default-enigma-button-style",
};

const DEFAULT_CLASSNAMES: Omit<
    NonNullable<DialogProps["classNames"]>,
    "wrapper"
> = {
    footer: "default-enigma-footer-style",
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
        <StyledModal
            {...rest}
            okText={okText}
            cancelText={cancelText}
            okButtonProps={okButtonProps}
            cancelButtonProps={cancelButtonProps}
            classNames={{ ...DEFAULT_CLASSNAMES, ...classNames }}
        >
            {children}
        </StyledModal>
    );
};
