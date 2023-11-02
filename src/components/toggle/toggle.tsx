import React, { forwardRef } from "react";
import { Switch as AntdSwitch } from "antd";
import { ToggleProps } from "./toggle.types";

export const Toggle = forwardRef<HTMLElement, ToggleProps>(
    ({ ...rest }: ToggleProps, ref) => {
        return <AntdSwitch ref={ref} {...rest} />;
    }
);

Toggle.displayName = "Toggle";
