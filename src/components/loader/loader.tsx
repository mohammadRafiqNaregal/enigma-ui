import React from "react";
import Icon from "@ant-design/icons";
import { Spin as AntdSpin } from "antd";
import { DefaultSVG } from "./core/components/defaultSvg";
import { StyledContent } from "./loader.styles";
import { LoaderProps } from "./loader.types";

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
