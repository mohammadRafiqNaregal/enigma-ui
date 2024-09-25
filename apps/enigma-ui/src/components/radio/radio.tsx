import React, { forwardRef } from "react";
import { Radio as AntdRadio } from "antd";
import { RadioRef } from "antd/es/radio";
import { StyledRadio } from "./radio.styles";
import { RadioProps, CompoundedRadioType } from "./radio.types";

export const InternalRadio = forwardRef<RadioRef, RadioProps>(
    ({ ...rest }, ref) => {
        return <StyledRadio ref={ref} {...rest}></StyledRadio>;
    }
);

InternalRadio.displayName = "InternalRadio";

export const Radio = InternalRadio as CompoundedRadioType;
Radio.displayName = "Radio";
Radio.Group = AntdRadio.Group;
