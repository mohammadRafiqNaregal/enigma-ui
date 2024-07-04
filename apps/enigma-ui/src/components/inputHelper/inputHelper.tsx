import React from "react";
import { StyledCaption } from "./inputHelper.styles";
import { InputHelperProps } from "./inputHelper.types";

export const InputHelper = ({ children, ...rest }: InputHelperProps) => {
    return (
        <StyledCaption caption {...rest}>
            {children}
        </StyledCaption>
    );
};

InputHelper.displayName = "InputHelper";
