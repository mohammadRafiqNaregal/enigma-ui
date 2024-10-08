import React, { forwardRef } from "react";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { StyledCode } from "./code.styles";
import { CodeProps } from "./typography.types";

export const Code = forwardRef<HTMLElement, CodeProps>(
    ({ children, ...rest }, ref) => {
        const token = useEnigmaToken();
        return (
            <StyledCode {...rest} token={token} ref={ref}>
                {children}
            </StyledCode>
        );
    }
);

Code.displayName = "Code";
