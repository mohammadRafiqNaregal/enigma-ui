import React from "react";
import { Collapse as AntdCollapse } from "antd";
import {
    ChevronRightOutlined,
    ChevronDownOutlined,
} from "@phonepe/enigma-ui-icons";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { Size } from "@type/sizing";
import { CollapsibleProps } from "./collapsible.types";

export const Collapsible = ({
    disabled = false,
    size = "medium",
    ...rest
}: CollapsibleProps) => {
    const token = useEnigmaToken();

    return (
        <AntdCollapse
            {...rest}
            {...(disabled && { collapsible: "disabled" })}
            expandIcon={({ isActive }) => {
                const Chevron = isActive
                    ? ChevronDownOutlined
                    : ChevronRightOutlined;
                return (
                    <Chevron
                        {...(disabled && {
                            color: token?.color?.icon?.iconDisabled,
                        })}
                        size="small"
                    />
                );
            }}
            size={Size[size]}
        />
    );
};

Collapsible.displayName = "Collapsible";
