import React, { forwardRef } from "react";
import { TextAreaRef } from "antd/es/input/TextArea";
import { Input } from "@components/input";
import { DescriptionBoxProps } from "./descriptionBox.types";

const { TextArea } = Input;
export const DescriptionBox = forwardRef<TextAreaRef, DescriptionBoxProps>(
    ({ ...rest }, ref) => {
        return <TextArea ref={ref} {...rest} />;
    }
);

DescriptionBox.displayName = "DescriptionBox";
