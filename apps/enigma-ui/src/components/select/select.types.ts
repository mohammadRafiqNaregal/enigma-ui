import { SelectProps as AntdSelectProps } from "antd";
import { BaseSelectRef } from "rc-select";
import { BaseOptionType, DefaultOptionType } from "rc-select/lib/Select";

export interface SelectProps
    extends Omit<
        AntdSelectProps<unknown, BaseOptionType | DefaultOptionType>,
        "suffixIcon"
    > {
    label?: string;
    helperText?: string;
    required?: boolean;
}

export type SelectType = React.ForwardRefExoticComponent<
    SelectProps & React.RefAttributes<BaseSelectRef>
> & {
    displayName?: string;
    Option: React.FC<OptionProps>;
};

// option types

export interface BaseOptionProps {
    label: string | number;
    value: string | number;
}
export interface OptionProps {
    children?: React.ReactNode;
    /** Save for customize data */
    [prop: string]: unknown;
}
