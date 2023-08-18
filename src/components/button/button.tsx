import { useTheme } from "@emotion/react";
import React from "react";
import { StyledButton } from "./button.styles";
import { ButtonProps } from "./button.type";

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, ...rest }, ref) => {
    const theme = useTheme();
    return (
      <StyledButton theme={theme} ref={ref} {...rest}>
        {children}
      </StyledButton>
    );
  }
);
