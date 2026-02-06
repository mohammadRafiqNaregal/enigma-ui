import { CheckboxProps as AntdCheckboxProps, CheckboxRef } from "antd";
import type { CheckboxChangeEvent } from "antd/es/checkbox";
import Group from "antd/es/checkbox/Group";
import { SizeKeys } from "@type/sizing";

export type { CheckboxChangeEvent };

export interface CheckboxProps extends AntdCheckboxProps {
    size?: Exclude<SizeKeys, "small">;
}
export type CheckboxValueType = string | number | boolean;

export type CompoundedCheckboxType = React.ForwardRefExoticComponent<
    CheckboxProps & React.RefAttributes<CheckboxRef>
> & {
    Group: typeof Group;
};
