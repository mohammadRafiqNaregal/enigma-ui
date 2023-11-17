import { BreadcrumbProps as antdBreadcrumbProps } from "antd";

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface BreadcrumbProps
    extends Omit<antdBreadcrumbProps, "separator" | "items"> {
    separator?: "slash" | "arrow";
    highlightLast?: boolean;
    items?: BreadcrumbItem[];
}
