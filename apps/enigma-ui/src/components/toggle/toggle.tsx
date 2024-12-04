import React, { forwardRef } from "react";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { MappedSizeDefault } from "@type/sizing";
import { ToggleProps } from "./toggle.types";
import { StyledToggle } from "./toggle.styles";

export const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(
    ({ size = "medium", ...rest }: ToggleProps, ref) => {
        const tokens = useEnigmaToken();

        return (
            <StyledToggle
                tokens={tokens}
                ref={ref}
                size={MappedSizeDefault[size]}
                {...rest}
            />
        );
    }
);

Toggle.displayName = "Toggle";
