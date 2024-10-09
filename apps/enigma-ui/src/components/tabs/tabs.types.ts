import { TabsProps as AntdTabsProps } from "antd";
import { SizeKeys } from "@type/sizing";

export enum TabType {
    primary = "primary",
    underlined = "underlined",
    segmented = "segmented",
}

export interface TabsProps
    extends Omit<AntdTabsProps, "type" | "size" | "tabPosition"> {
    type?: keyof typeof TabType;
    size?: Exclude<SizeKeys, "small">;
}
