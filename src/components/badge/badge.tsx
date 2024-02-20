import React from "react";
import { theme } from "antd";
import { StyledBadge } from "./badge.styles";
import { BadgeProps } from "./badge.types";

export const Badge: React.FC<BadgeProps> = ({ children, ...rest }) => {
    const { token } = theme.useToken();
    return (
        <StyledBadge {...rest} token={token}>
            {children}
        </StyledBadge>
    );
};
