import React from "react";
import { Typography as AntDTypography, theme } from "antd";
import { LinkProps as AntDLinkProps } from "antd/es/typography/Link";
import { TextProps as AntDTextProps } from "antd/es/typography/Text";
const { useToken } = theme;

const { Text: AntDText, Link: AntDLink, Title } = AntDTypography;

export interface TextProps extends AntDTextProps {
    caption?: boolean;
}

export interface LinkProps extends AntDLinkProps {
    caption?: boolean;
}

const Text: React.FC<TextProps> = ({
    children,
    caption,
    type,
    style = {},
    ...rest
}) => {
    const { token } = useToken();

    // TODO: remove inline style
    if (caption)
        return (
            <AntDText
                type={type || "secondary"}
                style={{ ...style, fontSize: `${token.fontSizeSM}px` }}
                {...rest}
            >
                {children}
            </AntDText>
        );
    return (
        <AntDText type={type} style={style} {...rest}>
            {children}
        </AntDText>
    );
};

const Link: React.FC<LinkProps> = ({
    children,
    caption,
    type,
    style = {},
    ...rest
}) => {
    const { token } = useToken();
    if (caption)
        return (
            <AntDLink
                type={type || "secondary"}
                style={{ ...style, fontSize: `${token.fontSizeSM}px` }}
                {...rest}
            >
                {children}
            </AntDLink>
        );
    return (
        <AntDLink type={type} style={style} {...rest}>
            {children}
        </AntDLink>
    );
};

export { Text, Link, Title };

const Typography = { Text, Link, Title };
export default Typography;
