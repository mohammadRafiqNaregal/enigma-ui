import { CollapseProps as AntdCollapseProps } from "antd";
export interface CollapsibleProps
    extends Omit<AntdCollapseProps, "collapsible"> {
    // Add any additional props
    disabled?: boolean;
}
