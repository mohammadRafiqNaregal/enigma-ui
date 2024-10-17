import React, { forwardRef } from "react";
import { Switch as AntdSwitch } from "antd";
import { MappedSizeDefault } from "@type/sizing";
import { ToggleProps } from "./toggle.types";

export const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(
    ({ size = "medium", ...rest }: ToggleProps, ref) => {
        return (
            <AntdSwitch ref={ref} size={MappedSizeDefault[size]} {...rest} />
        );
    }
);

Toggle.displayName = "Toggle";
