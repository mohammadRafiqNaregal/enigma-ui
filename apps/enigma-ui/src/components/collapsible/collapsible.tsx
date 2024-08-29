import React from "react";
import { Collapse as AntdCollapse } from "antd";
import { Size } from "@type/sizing";
import { ChevronDownIcon, ChevronRightIcon } from "@assets/icons";
import { CollapsibleProps } from "./collapsible.types";

export const Collapsible = ({
    disabled = false,
    size = "medium",
    ...rest
}: CollapsibleProps) => {
    return (
        <AntdCollapse
            {...rest}
            {...(disabled && { collapsible: "disabled" })}
            expandIcon={({ isActive }) =>
                isActive ? (
                    <ChevronDownIcon width={16} height={16} />
                ) : (
                    <ChevronRightIcon width={16} height={16} />
                )
            }
            size={Size[size]}
        />
    );
};

Collapsible.displayName = "Collapsible";
