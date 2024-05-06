import React from "react";
import { theme } from "antd";
import {
    StyledTag,
    StyledCloseIconContainer,
    StyledDefaultCloseIcon,
} from "./tag.styles";
import { TagProps } from "./tag.types";

export const Tag: React.FC<TagProps> = ({
    closeIcon,
    prefix,
    onClose,
    children,
    size,
    ...rest
}) => {
    const { token } = theme.useToken();
    const showDefaultCloseIcon = typeof closeIcon === "boolean";

    return (
        <StyledTag
            token={token}
            hasPrefix={Boolean(prefix)}
            hasCloseIcon={Boolean(closeIcon)}
            size={size}
            {...rest}
        >
            {prefix}
            <span>{children}</span>
            {closeIcon && (
                <StyledCloseIconContainer
                    onClick={onClose}
                    applyDefaultStyles={showDefaultCloseIcon}
                    token={token}
                >
                    {showDefaultCloseIcon ? (
                        <StyledDefaultCloseIcon size={size} />
                    ) : (
                        closeIcon
                    )}
                </StyledCloseIconContainer>
            )}
        </StyledTag>
    );
};
