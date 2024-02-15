import React from "react";
import { Collapse as AntdCollapse } from "antd";
import { ChevronDownIcon, ChevronRightIcon } from "@src/assets/icons";
import { CollapsibleProps } from "./collapsible.types";

export const Collapsible = ({
    disabled = false,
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
        />
    );
};

Collapsible.displayName = "Collapsible";
