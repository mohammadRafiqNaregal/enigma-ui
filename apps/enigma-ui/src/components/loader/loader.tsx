import React from "react";
import Icon from "@ant-design/icons";
import { Spin as AntdSpin } from "antd";
import { MappedSizeDefault } from "@type/sizing";
import { DefaultSVG } from "./core/components/defaultSvg";
import { StyledContent } from "./loader.styles";
import { LoaderProps } from "./loader.types";

export const Loader = ({ children, size = "medium", ...rest }: LoaderProps) => {
    return (
        <AntdSpin
            indicator={<Icon spin component={DefaultSVG} />}
            size={MappedSizeDefault[size]}
            {...rest}
        >
            {children ?? <StyledContent />}
        </AntdSpin>
    );
};

Loader.displayName = "Loader";
