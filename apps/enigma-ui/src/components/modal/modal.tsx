import React from "react";
import { ButtonProps } from "antd";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { XCloseIcon } from "@assets/icons";
import { StyledModal, StyledDivider } from "./modal.styles";
import { ModalProps } from "./modal.types";

const DEFAULT_FOOTER_BUTTON_PROPS: ButtonProps = {
    size: "large",
    className: "default-enigma-button-style",
};

const DEFAULT_CLASSNAMES: ModalProps["classNames"] = {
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

    const token = useEnigmaToken();

    return (
        <StyledModal
            {...rest}
            okText={okText}
            cancelText={cancelText}
            okButtonProps={okButtonProps}
            cancelButtonProps={cancelButtonProps}
            classNames={{ ...DEFAULT_CLASSNAMES, ...classNames }}
            closeIcon={<XCloseIcon />}
        >
            <StyledDivider token={token} />
            {children}
            <StyledDivider token={token} />
        </StyledModal>
    );
};
