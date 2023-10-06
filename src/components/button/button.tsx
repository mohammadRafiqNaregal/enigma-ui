import React, { forwardRef } from "react";
import { StyledButton } from "./button.styles";
import { ButtonProps } from "./button.types";

export const Button = forwardRef<HTMLElement, ButtonProps>(
    ({ children, ...rest }, ref) => {
        return (
            <StyledButton ref={ref} {...rest}>
                {children}
            </StyledButton>
        );
    }
);

Button.displayName = "Button";
