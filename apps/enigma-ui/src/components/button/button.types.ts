import { ComponentPropsWithRef } from "react";
import { ButtonProps as antdButtonProps, Button } from "antd";
const ButtonTypes = [
    "primary",
    "secondary",
    "tertiary",
    "link",
    "text",
    "dashed",
] as const;

export type ButtonType = (typeof ButtonTypes)[number];

export interface ButtonProps extends Omit<antdButtonProps, "type" | "size"> {
    // Add any additional props
    type?: ButtonType;
    error?: boolean;
    size?: "small" | "medium" | "large" | "regular";
}

export type ButtonRef = ComponentPropsWithRef<typeof Button>["ref"];
