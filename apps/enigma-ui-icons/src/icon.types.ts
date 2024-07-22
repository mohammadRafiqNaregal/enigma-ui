import { SVGProps } from "react";

export enum IconSize {
    small = "small",
    medium = "medium",
    large = "large",
}

export interface EnigmaIconProps extends SVGProps<SVGSVGElement> {
    size?: keyof typeof IconSize;
}
