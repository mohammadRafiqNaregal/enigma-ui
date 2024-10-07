import { DrawerProps } from "antd/lib/drawer";

export interface SideDrawerProps extends DrawerProps {
    // You can add custom props if needed, but this is optional
    closeIcon?: boolean | React.ReactElement | Iterable<React.ReactNode> | null;
}
