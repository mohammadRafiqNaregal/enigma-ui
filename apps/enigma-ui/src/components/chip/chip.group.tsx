import React, { ForwardedRef, forwardRef, useState } from "react";
import { Chip } from "./chip";
import { StyledChipGroup } from "./chip.styles";
import { ChipGroupProps } from "./chip.types";

export const Group = forwardRef(
    (
        { onChange, options, ...rest }: ChipGroupProps,
        ref: ForwardedRef<HTMLDivElement>
    ) => {
        const [groupValue, setGroupValue] = useState<string[]>([]);
        const groupOnChange = (e, { value, selected }) => {
            let groupValueCopy;
            if (selected) {
                groupValueCopy = [...groupValue, value];
            } else {
                groupValueCopy = groupValue.filter((item) => item !== value);
            }
            setGroupValue(groupValueCopy);
            onChange?.(e, groupValueCopy);
        };
        return (
            <StyledChipGroup ref={ref} {...rest}>
                {options.map(({ value, label, ...rest }) => (
                    <Chip
                        key={value}
                        onClick={(e, selected) =>
                            groupOnChange(e, { value, selected })
                        }
                        {...rest}
                    >
                        {label}
                    </Chip>
                ))}
            </StyledChipGroup>
        );
    }
);

Group.displayName = "ChipGroup";
