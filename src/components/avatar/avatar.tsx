import React from "react";
import { theme } from "antd";
import {
    StyledOnlineIcon,
    StyledVerifiedIcon,
    StyledAvatar,
    StyledBadge,
    StyledPlaceholder,
} from "./avatar.styles";
import { AvatarProps } from "./avatar.types";
const { useToken } = theme;

const sizeMap = {
    large: {
        badge: "sizeMS",
        placeholder: 24,
    },
    default: {
        badge: "sizeSM",
        placeholder: 20,
    },
    small: {
        badge: "sizeXS",
        placeholder: 15,
    },
} as const;

const statusIconMap = {
    online: "online",
    verified: "verified",
    none: "",
};

const getStatusIconComponent = (statusIcon, dimension) => {
    switch (statusIcon) {
        case statusIconMap.verified:
            return (
                <StyledVerifiedIcon
                    src="./verified_tick.png"
                    dimension={dimension}
                />
            );
        case statusIconMap.online:
            return <StyledOnlineIcon dimension={dimension} />;
        default:
            return null;
    }
};

export const Avatar: React.FC<AvatarProps> = (
    { placeholder = "", size = "default", statusIcon = "none", ...rest },
    ref
) => {
    const { token } = useToken();

    return (
        <StyledBadge
            count={getStatusIconComponent(
                statusIcon,
                token[sizeMap[size].badge]
            )}
            className={`${statusIconMap[statusIcon]}`}
        >
            <StyledAvatar ref={ref} {...rest} size={size}>
                {placeholder === "" ? (
                    <StyledPlaceholder
                        width={sizeMap[size].placeholder}
                        height={sizeMap[size].placeholder}
                    />
                ) : (
                    placeholder
                )}
            </StyledAvatar>
        </StyledBadge>
    );
};
