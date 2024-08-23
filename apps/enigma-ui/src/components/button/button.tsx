import React, { forwardRef } from "react";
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
            ...rest
        }: ButtonProps,
        ref: ButtonRef
    ) => {
        return (
            <StyledButton
                ref={ref}
                type={ButtonTypes[type]}
                size={Size[size]}
                iconPosition={iconPosition}
                loading={loading}
                icon={icon}
                className={`${ButtonTypes[type]}-custom`}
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
