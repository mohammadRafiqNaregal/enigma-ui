import React from "react";
import { Spin as AntdSpin } from "antd";
import { cx } from "@emotion/css";
import { MappedSizeDefault } from "@type/sizing";
import { getLoader } from "./core/components/defaultSvg";
import { loaderClass, StyledContent } from "./loader.styles";
import { LoaderProps } from "./loader.types";

const sizeMapping = {
    medium: "48px",
    small: "32px",
    large: "56px",
};

export const Loader = ({
    children,
    size = "medium",
    className,
    ...rest
}: LoaderProps) => {
    const CustomLoadingIcon = getLoader(sizeMapping[size]);
    return (
        <AntdSpin
            indicator={<CustomLoadingIcon />}
            size={MappedSizeDefault[size]}
            className={cx(loaderClass, className)}
            {...rest}
        >
            {children ?? <StyledContent />}
        </AntdSpin>
    );
};

Loader.displayName = "Loader";
