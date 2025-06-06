import React from "react";
import { Avatar as AntdAvatar } from "antd";
import { Avatar } from "./avatar";
import { AvatarGroupProps, ProfilePicture } from "./avatar.types";

const returnDisplayAvatars = (profilePictures: ProfilePicture[], size) => {
    return profilePictures.map(({ id, imageUrl }) => (
        <Avatar key={id} src={imageUrl} size={size} />
    ));
};

export const AvatarGroup: React.FC<AvatarGroupProps> = ({
    profilePictures = [],
    size = "medium",
    ...rest
}) => {
    return (
        <AntdAvatar.Group max={{ count: 10 }} {...rest}>
            {returnDisplayAvatars(profilePictures, size)}
            <Avatar placeholder="+5" size={size}></Avatar>
        </AntdAvatar.Group>
    );
};
