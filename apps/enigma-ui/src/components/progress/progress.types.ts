import { ReactNode } from "react";
import { EnigmaTokens } from "@type/tokens";
import { SizeKeysV2 } from "../../types/sizing";

export enum InfoPosition {
    Right = "right",
    BottomFloat = "bottom-float",
    Bottom = "bottom",
    TopFloat = "top-float",
}

export enum ProgressType {
    Line = "line",
    Circle = "circle",
}

export type CircleSize = Exclude<`${SizeKeysV2}`, "xlarge">;
export interface ProgressProps {
    type?: `${ProgressType}`;
    showInfo?: boolean;
    infoPosition?: `${InfoPosition}`;
    percent?: number;
    size?: number;
    circleSize?: CircleSize;
    format?: (percent: number) => string | ReactNode;
    customContent?: ReactNode;
    isHalfCircle?: boolean;
    strokeWidth?: number;
    trailWidth?: number;
    gapDegree?: number;
}

export interface ProgressInfoProps extends ProgressProps {
    showInfo: boolean;
    type: ProgressType;
    percent: number;
    infoPosition: InfoPosition;
    format: (percent: number) => string | ReactNode;
    customContent: ReactNode;
    isHalfCircle: boolean;
    circleSize: CircleSize;
}

export interface IRenderInfoParams {
    tokens: EnigmaTokens;
    text: ReactNode;
    infoPosition: InfoPosition;
    type: ProgressType;
    percent: number;
    customContent: ReactNode;
    isHalfCircle: boolean;
    circleSize: CircleSize;
}
