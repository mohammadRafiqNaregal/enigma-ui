import { useTheme } from "@emotion/react";
import styled from "@emotion/styled";
import React from "react";

interface ButtonProps {
  label: string;
  variant?: "primary" | "secondary";
  onClick?: React.MouseEventHandler<HTMLElement>;
}

// components/Button/StyledButton.js

const StyledButton = styled.button`
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s, color 0.3s;

  color: ${(props) => {
    return "red";
    //@ts-ignore
    return props.theme.colors.primary;
  }};
`;
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ label, ...rest }, ref) => {
    const theme = useTheme();
    return (
      <StyledButton theme={theme} ref={ref} {...rest}>
        {label}
      </StyledButton>
    );
  }
);
Button.displayName = "Button";
export default Button;
