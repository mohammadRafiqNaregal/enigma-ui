import React, { forwardRef } from "react";
import { Switch as AntdSwitch } from "antd";
import { ToggleProps } from "./toggle.types";

export const Toggle = forwardRef(({ ...rest }: ToggleProps) => {
    return <AntdSwitch {...rest} />;
});

Toggle.displayName = "Toggle";
