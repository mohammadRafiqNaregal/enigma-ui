import React from "react";
import { TypographyTypes } from "@components/typography";
import { StyledCaption } from "./inputHelper.styles";
import { InputHelperProps } from "./inputHelper.types";

export const InputHelper = ({ children, type, ...rest }: InputHelperProps) => {
    return (
        <StyledCaption
            type={type || TypographyTypes.secondary}
            level={3}
            {...rest}
        >
            {children}
        </StyledCaption>
    );
};

InputHelper.displayName = "InputHelper";
