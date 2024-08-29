import { CollapseProps as AntdCollapseProps } from "antd";
import { SizeKeys } from "@type/sizing";
export interface CollapsibleProps
    extends Omit<AntdCollapseProps, "collapsible" | "expandIcon" | "size"> {
    // Add any additional props
    disabled?: boolean;
    size?: SizeKeys;
}
