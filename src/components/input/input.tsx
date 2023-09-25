import React from "react";
import { Input as AntdInput } from "antd";
import { Text } from "@components/typography";
import { InputProps } from "./input.types";

const helperTextMap = {
    "": undefined,
    "error": "danger",
};

export const Input: React.FC<InputProps> = ({ ...rest }, ref) => {
    const { label, helperText, status = "" } = rest;
    // delete to stop propogating them as html-tags
    delete rest["helperText"];
    delete rest["label"];
    return (
        <div>
            {label && <Text>{label}</Text>}
            <AntdInput ref={ref} {...rest} />
            {helperText && (
                <Text caption type={helperTextMap[status] || status}>
                    {helperText}
                </Text>
            )}
        </div>
    );
};
