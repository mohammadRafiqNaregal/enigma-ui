import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { Avatar, Badge } from "antd";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { UserIcon } from "@assets/icons";

const getAvatarCSS = () => {
    const token = useEnigmaToken();
    return css`
        background-color: ${token["colorBgLayout"]};
        color: ${token["colorTextSecondary"]};
    `;
};

const getOnlineIconCSS = (dimension) => {
    const token = useEnigmaToken();
    return css`
        width: ${dimension}px;
        height: ${dimension}px;
        background-color: ${token["green"]};
        border: 1px solid white;
        border-radius: 50%;
        && {
            top: 80%;
        }
    `;
};

export const StyledOnlineIcon = styled.div<{ dimension }>`
    ${({ dimension }) => getOnlineIconCSS(dimension)}
`;

export const StyledVerifiedIcon = styled.img<{ dimension }>`
    background-color: transparent;
    width: ${(props) => props.dimension}px;
    height: ${(props) => props.dimension}px;
    && {
        top: 80%;
    }
`;

export const StyledPlaceholder = styled(UserIcon)`
    margin-top: 4px;
`;

export const StyledAvatar = styled(Avatar)`
    ${() => getAvatarCSS()}
`;

export const StyledBadge = styled(Badge)``;
