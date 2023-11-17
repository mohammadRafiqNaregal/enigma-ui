import React from "react";
import Icon from "@ant-design/icons";
import { Spin as AntdSpin } from "antd";
import { StyledContent } from "./loader.styles";
import { LoaderProps } from "./loader.types";
import { DefaultSVG } from "./utils/defaultSvg";

export const Loader = ({ children, size, ...rest }: LoaderProps) => {
    return (
        <AntdSpin
            indicator={<Icon spin component={DefaultSVG} />}
            size={size}
            {...rest}
        >
            {children ?? <StyledContent />}
        </AntdSpin>
    );
};

Loader.displayName = "Loader";
