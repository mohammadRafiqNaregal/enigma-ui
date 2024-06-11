import React, { forwardRef } from "react";
import { StyledButton } from "./button.styles";
import { ButtonProps, ButtonRef } from "./button.types";

const typeMap = {
    tertiary: "text",
    secondary: "default",
};

const sizeMap = {
    regular: "regular",
};

export const Button = forwardRef(
    (
        {
            children,
            type = "secondary",
            size = "regular",
            error,
            ...rest
        }: ButtonProps,
        ref: ButtonRef
    ) => {
        return (
            <StyledButton
                ref={ref}
                type={typeMap[type] || type}
                size={sizeMap[size] || size}
                danger={error}
                {...rest}
            >
                {children}
            </StyledButton>
        );
    }
);

Button.displayName = "Button";
