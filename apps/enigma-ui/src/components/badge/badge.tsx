import React from "react";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { BadgeProps } from "./badge.types";
import { BadgeLabel, StyledBadge, BadgeIcon } from "./badge.styles";

export const Badge: React.FC<BadgeProps> = ({
    label,
    type = "neutral",
    size = "xxsmall",
    icon,
    variant = "solid",
}) => {
    const token = useEnigmaToken();
    return (
        <StyledBadge variant={variant} type={type} size={size} token={token}>
            {icon && (
                <BadgeIcon size={size} token={token} type={type}>
                    {icon}
                </BadgeIcon>
            )}
            <BadgeLabel>{label}</BadgeLabel>
        </StyledBadge>
    );
};
