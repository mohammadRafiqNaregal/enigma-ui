import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { Menu, MenuProps } from "antd";

const getRectifiedIconStyles = (mode?: MenuProps["mode"]) => css`
    justify-content: ${mode === "vertical" ? "flex-start" : "center"};
    padding: ${mode === "vertical" ? "0 12px" : "12px"};
    display: flex;
    align-items: center;
    margin: 0;
    height: auto;
`;

export const StyledMenu = styled(Menu)`
    .ant-menu-item,
    .ant-menu-submenu-title.ant-menu-submenu-title {
        ${({ inlineCollapsed, mode }) => {
            if (inlineCollapsed) return getRectifiedIconStyles();
            if (mode === "vertical") return getRectifiedIconStyles(mode);
            return "";
        }}
    }

    .ant-menu-title-content {
        display: ${({ inlineCollapsed }) =>
            inlineCollapsed ? "none !important" : "inline-block"};
        ${({ mode }) => {
            if (mode === "horizontal") return "margin: 0 !important;";
            return "";
        }}
    }
`;
