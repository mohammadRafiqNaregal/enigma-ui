import { SegmentedProps as AntdSegmentedProps } from "antd";
import { SizeKeys } from "@type/sizing";
import { EnigmaTokens } from "@type/tokens";
import { TabsProps } from "./tabs.types";

export type SegmentedProps = Omit<
    AntdSegmentedProps<string>,
    "size" | "options" | "defaultValue"
> & {
    size?: Exclude<SizeKeys, "small">;
    items?: TabsProps["items"];
    defaultTab?: string;
};

export interface IStyledTabContainer {
    token: EnigmaTokens;
}
