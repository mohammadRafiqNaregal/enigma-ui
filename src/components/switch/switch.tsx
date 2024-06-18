import React, { forwardRef } from "react";
import { Switch as AntdSwitch } from "antd";
import { SwitchProps } from "./switch.types";

export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(
    ({ ...rest }: SwitchProps, ref) => {
        return <AntdSwitch ref={ref} {...rest} />;
    }
);

Switch.displayName = "Switch";
