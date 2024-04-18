import React from "react";
import { theme } from "antd";
import { StyledLabel } from "./inputLabel.styles";
import { InputLabelProps } from "./inputLabel.types";

export const InputLabel = ({
    children,
    required,
    ...rest
}: InputLabelProps) => {
    const { token } = theme.useToken();
    return (
        <StyledLabel token={token} required={required} {...rest}>
            {children}
        </StyledLabel>
    );
};

InputLabel.displayName = "InputLabel";
