import React from "react";
import { Tabs as AntdTabs } from "antd";
import { Size } from "@type/sizing";
import { TabsProps } from "./tabs.types";

const typeMap = {
    primary: "line",
    secondary: "card",
    tertiary: "editable-card",
};
export const Tabs = ({
    type = "primary",
    size = "medium",
    ...rest
}: TabsProps) => {
    return (
        <AntdTabs type={typeMap[type] || type} size={Size[size]} {...rest} />
    );
};

Tabs.displayName = "Tabs";
