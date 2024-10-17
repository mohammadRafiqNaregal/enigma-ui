import React, { forwardRef } from "react";
import { cx } from "@emotion/css";
import { Size } from "../../types/sizing";
import { StyledButton, StyledSpanContainer } from "./button.styles";
import {
    ButtonProps,
    ButtonRef,
    ButtonTypes,
    IconPosition,
} from "./button.types";

export const Button = forwardRef(
    (
        {
            children,
            type = ButtonTypes.primary,
            size = "medium",
            iconPosition = IconPosition.start,
            loading,
            icon,
            className = "",
            ...rest
        }: ButtonProps,
        ref: ButtonRef
    ) => {
        const ENIGMA_BUTTON_CLASS = `enigma-${ButtonTypes[type]}-button`;
        if (type == ButtonTypes.tonal) type = ButtonTypes.primary;
        if (icon) {
            icon = React.cloneElement(icon as React.ReactElement, {
                className: "custom-icon",
            });
        }
        return (
            <StyledButton
                ref={ref}
                type={ButtonTypes[type]}
                size={Size[size]}
                iconPosition={iconPosition}
                loading={loading}
                icon={icon}
                className={`${className} ${ENIGMA_BUTTON_CLASS}`}
                {...rest}
            >
                {loading && !icon ? (
                    <StyledSpanContainer>{children}</StyledSpanContainer>
                ) : (
                    children
                )}
            </StyledButton>
        );
    }
);

Button.displayName = "Button";
