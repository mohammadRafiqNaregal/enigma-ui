import { TabsProps as AntdTabsProps } from "antd";

type TabType = "primary" | "secondary" | "tertiary" | "editable-card";

export interface TabsProps extends Omit<AntdTabsProps, "type"> {
    type?: TabType;
}
