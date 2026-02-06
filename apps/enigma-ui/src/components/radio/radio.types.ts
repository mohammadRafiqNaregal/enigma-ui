import { RadioProps as AntdRadioProps } from "antd";
import { RadioRef } from "antd/es/radio";
import Group from "antd/es/radio/group";
import { SizeKeys } from "@type/sizing";

export interface RadioProps extends AntdRadioProps {
    size?: Exclude<SizeKeys, "small">;
}

export type CompoundedRadioType = React.ForwardRefExoticComponent<
    RadioProps & React.RefAttributes<RadioRef>
> & {
    Group: typeof Group;
};

export type { RadioChangeEvent } from "antd";
