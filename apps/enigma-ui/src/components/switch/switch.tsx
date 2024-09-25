import React, { forwardRef } from "react";
import { Switch as AntdSwitch } from "antd";
import { MappedSizeDefault } from "@type/sizing";
import { SwitchProps } from "./switch.types";

export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(
    ({ size = "medium", ...rest }: SwitchProps, ref) => {
        return (
            <AntdSwitch ref={ref} size={MappedSizeDefault[size]} {...rest} />
        );
    }
);

Switch.displayName = "Switch";
