import React from "react";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { Size } from "@type/sizing";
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
    size = Size.medium,
    onClick,
    ...rest
}) => {
    const token = useEnigmaToken();
    const showDefaultCloseIcon = typeof closeIcon === "boolean";

    return (
        <StyledTag
            token={token}
            hasPrefix={Boolean(prefix)}
            hasCloseIcon={Boolean(closeIcon)}
            hasOnClick={Boolean(onClick)}
            size={size}
            onClick={onClick}
            {...rest}
        >
            {prefix}
            <span>{children}</span>
            {closeIcon && (
                <StyledCloseIconContainer
                    onClick={(e) => {
                        e.stopPropagation();
                        onClose?.(e);
                    }}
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
