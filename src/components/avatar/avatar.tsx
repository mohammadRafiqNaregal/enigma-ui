import React from "react";
import { UserOutlined } from "@ant-design/icons";
import { theme } from "antd";
import {
    StyledOnlineIcon,
    StyledVerifiedIcon,
    StyledAvatar,
    StyledBadge,
} from "./avatar.styles";
import { AvatarProps } from "./avatar.types";
const { useToken } = theme;

const badgeSizeMap = {
    large: "sizeMS",
    default: "sizeSM",
    small: "sizeXS",
};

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
                token[badgeSizeMap[String(size)]]
            )}
            className={`${statusIconMap[statusIcon]}`}
        >
            <StyledAvatar ref={ref} {...rest} size={size}>
                {placeholder === "" ? <UserOutlined /> : placeholder}
            </StyledAvatar>
        </StyledBadge>
    );
};
