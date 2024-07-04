import { ReactNode } from "react";
import { ProgressProps as RcProgressProps } from "rc-progress";

export type InfoPosition = "default" | "top" | "bottom";
export type Status = "normal" | "exception" | "success";
export type ProgressType = "line" | "circle";

export interface ProgressProps extends RcProgressProps {
    // Add any additional props
    status?: Status;
    type?: ProgressType;
    showInfo?: boolean;
    infoPosition?: InfoPosition;
    percent?: number;
    size?: number;
    format?: (percent: number) => string | ReactNode;
}
