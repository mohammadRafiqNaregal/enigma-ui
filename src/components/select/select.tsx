import React, { forwardRef } from "react";
import { Select as AntdSelect } from "antd";
import { BaseSelectRef } from "rc-select";
import styles from "./select.module.scss";
import { OptionProps, SelectProps } from "./select.types";

const Option: React.FC<OptionProps> = ({ children, ...rest }) => {
    const AntdOption = AntdSelect.Option;
    return <AntdOption {...rest}>{children}</AntdOption>;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const Select: any = forwardRef<BaseSelectRef, SelectProps>(
    ({ className, children, ...rest }, ref) => {
        return (
            <AntdSelect
                className={`${styles["enigma-select"]} ${className}`}
                ref={ref}
                {...rest}
            >
                {children}
            </AntdSelect>
        );
    }
);

Select.displayName = "Select";
Select.Option = Option;

// export Option
// There is not types defined for option :(
// Please refer here for now
// https://ant.design/components/select#option-props
// const { Option } = AntdSelect;
// export { Option };
