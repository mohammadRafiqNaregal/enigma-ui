import { MenuProps } from "antd";

type MenuItem = Required<MenuProps>["items"][number] & {
    label: string;
    icon?: React.ReactNode;
    children?: MenuItem[];
    type?: string;
};

export type { MenuProps, MenuItem };
