import React from "react";
import { Collapse as AntdCollapse } from "antd";
import { Size } from "@type/sizing";
import { CollapsibleProps } from "./collapsible.types";
import ExpandIcon from "./expandIcon";

export const Collapsible = ({
    disabled = false,
    size = "medium",
    ...rest
}: CollapsibleProps) => {
    return (
        <AntdCollapse
            {...rest}
            {...(disabled && { collapsible: "disabled" })}
            expandIcon={ExpandIcon}
            size={Size[size]}
        />
    );
};

Collapsible.displayName = "Collapsible";
