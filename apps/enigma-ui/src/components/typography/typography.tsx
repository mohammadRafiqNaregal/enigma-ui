import React, { forwardRef } from "react";
import { Typography as AntDTypography } from "antd";
import { LinkProps as AntDLinkProps } from "antd/es/typography/Link";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { Text } from "./text";
import { Code } from "./code";
import { Footnote } from "./footnote";
import { Title } from "./title";

const { Link: AntDLink } = AntDTypography;

export interface LinkProps extends AntDLinkProps {
    caption?: boolean;
}

const Link = forwardRef<HTMLElement, LinkProps>(
    ({ children, caption, type, style = {}, ...rest }, ref) => {
        const token = useEnigmaToken();
        if (caption)
            return (
                <AntDLink
                    type={type || "secondary"}
                    style={{ ...style, fontSize: `${token.fontSizeSM}px` }}
                    ref={ref}
                    {...rest}
                >
                    {children}
                </AntDLink>
            );
        return (
            <AntDLink type={type} style={style} ref={ref} {...rest}>
                {children}
            </AntDLink>
        );
    }
);

const Link2 = forwardRef<HTMLElement, LinkProps>(
    ({ children, style = {}, ...rest }, ref) => {
        const token = useEnigmaToken();
        return (
            <AntDLink
                style={{ ...style, fontSize: `${token.fontSizeSM}px` }}
                ref={ref}
                {...rest}
            >
                {children}
            </AntDLink>
        );
    }
);

Link2.displayName = "Link2";

Link.displayName = "Link";

export { Text, Link, Title, Code, Footnote };

const Typography = { Text, Link, Title, Code, Footnote };
export default Typography;
