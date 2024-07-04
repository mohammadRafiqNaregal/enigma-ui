import React from "react";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { StyledBadge } from "./badge.styles";
import { BadgeProps } from "./badge.types";

export const Badge: React.FC<BadgeProps> = ({ children, ...rest }) => {
    const token = useEnigmaToken();
    return (
        <StyledBadge {...rest} token={token}>
            {children}
        </StyledBadge>
    );
};
