import { AvatarProps as antdavatarProps } from "antd";
import { SizeKeys } from "@type/sizing";

export interface AvatarProps extends Omit<antdavatarProps, "size"> {
    // Add any additional props
    statusIcon?: "none" | "online" | "verified";
    placeholder?: string;
    size?: SizeKeys;
    src?: string;
}

export interface ProfilePicture {
    id: string | number;
    imageUrl?: string;
}

export interface AvatarGroupProps extends Omit<antdavatarProps, "size"> {
    profilePictures?: Array<ProfilePicture>;
    size?: SizeKeys;
}
