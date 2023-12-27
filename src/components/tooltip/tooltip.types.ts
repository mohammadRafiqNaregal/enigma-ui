import { TooltipPropsWithOverlay as AntdTooltipProps } from "antd/es/tooltip/index";

export interface TooltipProps extends AntdTooltipProps {
    // Add any additional props
    supportText?: string;
    theme?: "light" | "dark";
}
