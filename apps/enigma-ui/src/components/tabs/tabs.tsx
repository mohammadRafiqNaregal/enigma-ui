import React, { useMemo } from "react";
import { Tabs as AntdTabs } from "antd";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { Size } from "@type/sizing";
import { TabsProps, TabType } from "./tabs.types";
import { Segmented } from "./segmented";
import {
    getTabBarStyle,
    StyledTabContainer,
    StyledLeftMarginContainer,
} from "./segmented.styles";
const typeMap = {
    [TabType.primary]: "card",
    [TabType.underlined]: "line",
} as const;

export const Tabs = ({
    type = TabType.primary,
    size = "medium",
    items = [],
    defaultActiveKey,
    ...rest
}: TabsProps) => {
    const token = useEnigmaToken();
    const modifiedItems = useMemo(
        () =>
            items.map((item) => ({
                ...item,
                ...(type === TabType.primary && {
                    children: (
                        <StyledLeftMarginContainer token={token}>
                            {item.children}
                        </StyledLeftMarginContainer>
                    ),
                }),
            })),
        [items]
    );
    const getTabBarStyles =
        type === TabType.underlined ? getTabBarStyle(token) : {};
    return type !== TabType.segmented ? (
        <StyledTabContainer token={token}>
            <AntdTabs
                type={typeMap[type]}
                size={Size[size]}
                items={modifiedItems}
                tabPosition="top"
                defaultActiveKey={defaultActiveKey}
                tabBarStyle={getTabBarStyles}
                {...rest}
            />
        </StyledTabContainer>
    ) : (
        <Segmented
            size={size}
            items={modifiedItems}
            defaultTab={defaultActiveKey}
            {...rest}
        />
    );
};

Tabs.displayName = "Tabs";
