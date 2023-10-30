import React, { forwardRef } from "react";
import Icon from "@ant-design/icons";
import { Spin as AntdSpin } from "antd";
import { StyledContent } from "./loader.styles";
import { LoaderProps } from "./loader.types";
import { DefaultSVG } from "./utils/defaultSvg";

export const Loader = forwardRef<HTMLDivElement, LoaderProps>(
    ({ children, size, content, ...rest }) => {
        return (
            <AntdSpin
                indicator={<Icon spin component={DefaultSVG} />}
                size={size}
                tip={content}
                {...rest}
            >
                {children ?? <StyledContent />}
            </AntdSpin>
        );
    }
);

Loader.displayName = "Loader";
