import { DrawerProps } from "antd/lib/drawer";
import { SizeKeysV2 } from "@type/sizing";

export type SideDrawerSize = Extract<SizeKeysV2, "small" | "medium" | "large">;

export interface SideDrawerProps extends Omit<DrawerProps, "size"> {
    // You can add custom props if needed, but this is optional
    closeIcon?: boolean | React.ReactElement | Iterable<React.ReactNode> | null;
    size?: SideDrawerSize;
}
