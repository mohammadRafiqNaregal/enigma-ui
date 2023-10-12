import { ButtonProps as antdButtonProps } from "antd";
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
