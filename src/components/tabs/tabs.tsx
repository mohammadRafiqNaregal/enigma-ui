import React from "react";
import { Tabs as AntdTabs } from "antd";
import { TabsProps } from "./tabs.types";

const typeMap = {
    primary: "card",
    secondary: "line",
    tertiary: "editable-card",
};
export const Tabs = ({ type = "primary", ...rest }: TabsProps) => {
    return <AntdTabs type={typeMap[type] || type} {...rest} />;
};

Tabs.displayName = "Tabs";
