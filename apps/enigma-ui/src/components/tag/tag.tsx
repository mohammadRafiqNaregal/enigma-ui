import React from "react";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { StyledTag } from "./tag.styles";
import { TagProps } from "./tag.types";

export const Tag: React.FC<TagProps> = ({
    children,
    type = "info",
    size = "small",
    variant = "outlined",
    ...rest
}) => {
    const token = useEnigmaToken();

    return (
        <StyledTag
            token={token}
            type={type}
            size={size}
            variant={variant}
            {...rest}
        >
            {children}
        </StyledTag>
    );
};
