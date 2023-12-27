import React from "react";
import { Collapse as AntdCollapse } from "antd";
import { CollapsibleProps } from "./collapsible.types";

export const Collapsible = ({
    disabled = false,
    ...rest
}: CollapsibleProps) => {
    return (
        <AntdCollapse
            {...rest}
            {...(disabled && { collapsible: "disabled" })}
        />
    );
};

Collapsible.displayName = "Collapsible";
