import React, { forwardRef } from "react";
import { Footnote as StyledFootnote } from "./footnote.styles";
import { FootnoteProps } from "./typography.types";

export const Footnote = forwardRef<HTMLParagraphElement, FootnoteProps>(
    ({ children, ...rest }, ref) => {
        return (
            <StyledFootnote {...rest} ref={ref}>
                {children}
            </StyledFootnote>
        );
    }
);

Footnote.displayName = "Footnote";
