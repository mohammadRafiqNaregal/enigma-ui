import React, { forwardRef } from "react";
import { Select as AntdSelect } from "antd";
import { BaseSelectRef } from "rc-select";
import { ChevronDownIcon } from "@src/assets/icons";
import { StyledSelect } from "./select.styles";
import { OptionProps, SelectProps } from "./select.types";

const Option: React.FC<OptionProps> = ({ children, ...rest }) => {
    const AntdOption = AntdSelect.Option;
    return <AntdOption {...rest}>{children}</AntdOption>;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const Select: any = forwardRef<BaseSelectRef, SelectProps>(
    ({ children, ...rest }, ref) => {
        return (
            <StyledSelect
                ref={ref}
                {...rest}
                suffixIcon={<ChevronDownIcon width={16} height={16} />}
            >
                {children}
            </StyledSelect>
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
