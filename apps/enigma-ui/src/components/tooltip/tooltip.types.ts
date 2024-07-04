import { ComponentPropsWithRef } from "react";
import { Tooltip } from "antd";
import { TooltipPropsWithOverlay as AntdTooltipProps } from "antd/es/tooltip/index";
export interface TooltipProps extends AntdTooltipProps {
    // Add any additional props
    supportText?: string;
    theme?: "light" | "dark";
}

export type ToolTipRef = ComponentPropsWithRef<typeof Tooltip>["ref"];
