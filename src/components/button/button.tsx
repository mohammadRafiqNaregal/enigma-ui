import React from "react";
import { StyledButton } from "./button.styles";
import { ButtonProps } from "./button.types";

export const Button: React.FC<ButtonProps> = ({ children, ...rest }, ref) => {
    return (
        <StyledButton ref={ref} {...rest}>
            {children}
        </StyledButton>
    );
};
