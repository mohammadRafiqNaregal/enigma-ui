import { TabsProps as AntdTabsProps } from "antd";
import { SizeKeys } from "@type/sizing";

type TabType = "primary" | "secondary" | "tertiary" | "editable-card";

export interface TabsProps extends Omit<AntdTabsProps, "type" | "size"> {
    type?: TabType;
    size?: SizeKeys;
}
