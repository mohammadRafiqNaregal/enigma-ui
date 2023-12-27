import React, { forwardRef } from "react";
import { theme as AntdTheme } from "antd";
import { StyledTooltip, StyledDiv, StyledText } from "./tooltip.styles";
import { TooltipProps } from "./tooltip.types";

const tooltipProps = {
    light: {
        bgColor: "colorWhite",
        titleColor: "colorTextSecondary",
        supportTextColor: "colorTextDescription",
    },
    dark: {
        bgColor: "colorBgSpotlight",
        titleColor: "colorBgBase",
        supportTextColor: "colorBgBase",
    },
};

const themeMap = {
    light: "theme-light",
    dark: "theme-dark",
};

const constructTooltipTitle = (title, supportText, color, token) => {
    return (
        <StyledDiv>
            <StyledText color={token[tooltipProps[color]["titleColor"]]} strong>
                {title}
            </StyledText>
            <StyledText color={token[tooltipProps[color]["supportTextColor"]]}>
                {supportText}
            </StyledText>
        </StyledDiv>
    );
};

export const Tooltip = forwardRef<HTMLElement, TooltipProps>(
    (
        {
            children,
            title,
            supportText = "",
            theme = "dark",
            className = "",
            ...rest
        },
        ref
    ) => {
        const { token } = AntdTheme.useToken();
        return (
            <StyledTooltip
                ref={ref}
                {...rest}
                title={constructTooltipTitle(title, supportText, theme, token)}
                color={token[tooltipProps[theme]["bgColor"]]}
                className={`${className} ${themeMap[theme]}`}
                destroyTooltipOnHide
            >
                {children}
            </StyledTooltip>
        );
    }
);

Tooltip.displayName = "Tooltip";
