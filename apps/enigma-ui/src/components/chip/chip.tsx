import React, { ForwardedRef, forwardRef, useState } from "react";
import { CloseOutlined } from "@phonepe/enigma-ui-icons";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { StyledChip, StyledCloseIconContainer } from "./chip.styles";
import { ChipProps } from "./chip.types";

export const Chip = forwardRef(
    (
        {
            defaultSelected,
            children,
            prefix,
            closeIcon,
            onClick,
            onClose,
            disabled,
            ...rest
        }: ChipProps,
        ref: ForwardedRef<HTMLButtonElement>
    ) => {
        const [selected, setSelected] = useState(defaultSelected);
        const token = useEnigmaToken();
        const showDefaultCloseIcon = typeof closeIcon === "boolean";

        return (
            <StyledChip
                token={token}
                onClick={(e) => {
                    if (!closeIcon) {
                        setSelected(!selected);
                        onClick?.(e, !selected);
                    } else {
                        onClick?.(e);
                    }
                }}
                selected={!closeIcon && selected}
                hasPrefix={Boolean(prefix)}
                hasCloseIcon={Boolean(closeIcon)}
                hasOnClick={Boolean(onClick)}
                disabled={disabled}
                ref={ref}
                {...rest}
            >
                {prefix}
                {children}
                {closeIcon && (
                    <StyledCloseIconContainer
                        onClick={(e) => {
                            e.stopPropagation();
                            onClose?.(e);
                        }}
                        disabled={disabled}
                    >
                        {showDefaultCloseIcon ? (
                            <CloseOutlined size="small" />
                        ) : (
                            closeIcon
                        )}
                    </StyledCloseIconContainer>
                )}
            </StyledChip>
        );
    }
);

Chip.displayName = "Chip";
