import React, { forwardRef } from "react";
import { Select as AntdSelect } from "antd";
import { BaseSelectRef } from "rc-select";
import { InputHelper } from "@components/inputHelper";
import { InputLabel } from "@components/inputLabel";
import { ChevronDownIcon } from "@src/assets/icons";
import { StyledSelect } from "./select.styles";
import { OptionProps, SelectProps } from "./select.types";

const helperTextMap = {
    "": undefined,
    "error": "danger",
};

const Option: React.FC<OptionProps> = ({ children, ...rest }) => {
    const AntdOption = AntdSelect.Option;
    return <AntdOption {...rest}>{children}</AntdOption>;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const Select: any = forwardRef<BaseSelectRef, SelectProps>(
    ({ children, label, required, status = "", helperText, ...rest }, ref) => {
        return (
            <>
                {label && <InputLabel required={required}>{label}</InputLabel>}
                <StyledSelect
                    ref={ref}
                    {...rest}
                    suffixIcon={<ChevronDownIcon width={16} height={16} />}
                >
                    {children}
                </StyledSelect>
                {helperText && (
                    <InputHelper type={helperTextMap[status] || status}>
                        {helperText}
                    </InputHelper>
                )}
            </>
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
