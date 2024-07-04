import { BreadcrumbProps as antdBreadcrumbProps } from "antd";
import { BreadcrumbItemType as BreadcrumbItem } from "antd/es/breadcrumb/Breadcrumb";

export { BreadcrumbItem };
export interface BreadcrumbProps
    extends Omit<antdBreadcrumbProps, "separator" | "items"> {
    separator?: "slash" | "arrow";
    highlightLast?: boolean;
    items?: BreadcrumbItem[];
}
