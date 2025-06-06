import React, { forwardRef } from "react";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { TitleProps } from "./typography.types";
import * as StyledTitle from "./title.styles";

const TagMappings = {
    STRONG: "strong",
    UNDERLINE: "u",
    MARK: "mark",
    ITALIC: "i",
    STRIKETHROUGH: "del",
} as const;

type TagMappingsValues = (typeof TagMappings)[keyof typeof TagMappings];

const TitleVariants = forwardRef<HTMLHeadingElement, TitleProps>(
    function TitleVariants({ children, level, ...restProps }, ref) {
        const token = useEnigmaToken();
        switch (level) {
            case 2: {
                return (
                    <StyledTitle.H2 ref={ref} token={token} {...restProps}>
                        {children}
                    </StyledTitle.H2>
                );
            }
            case 3: {
                return (
                    <StyledTitle.H3 ref={ref} token={token} {...restProps}>
                        {children}
                    </StyledTitle.H3>
                );
            }
            case 4: {
                return (
                    <StyledTitle.H4 ref={ref} token={token} {...restProps}>
                        {children}
                    </StyledTitle.H4>
                );
            }
            case 5: {
                return (
                    <StyledTitle.H5 ref={ref} token={token} {...restProps}>
                        {children}
                    </StyledTitle.H5>
                );
            }
            case 6: {
                return (
                    <StyledTitle.H6 ref={ref} token={token} {...restProps}>
                        {children}
                    </StyledTitle.H6>
                );
            }
            default: {
                return (
                    <StyledTitle.H1 ref={ref} token={token} {...restProps}>
                        {children}
                    </StyledTitle.H1>
                );
            }
        }
    }
);

TitleVariants.displayName = "Title";

interface TitleWrapperProps<C extends TagMappingsValues> {
    as?: C;
    children: React.ReactNode;
}

const TitleWrapper = <C extends TagMappingsValues = "strong">({
    as,
    children,
    ...props
}: TitleWrapperProps<C>) => {
    const Component = (as ?? TagMappings.STRONG) as React.ElementType;
    return <Component {...props}>{children}</Component>;
};

const generateTagList = ({
    mark,
    underline,
    strong,
    italic,
    strikethrough,
}) => {
    const arr: string[] = [];
    if (strong) arr.push(TagMappings.STRONG);
    if (underline) arr.push(TagMappings.UNDERLINE);
    if (mark) arr.push(TagMappings.MARK);
    if (italic) arr.push(TagMappings.ITALIC);
    if (strikethrough) arr.push(TagMappings.STRIKETHROUGH);
    return arr as Array<TagMappingsValues>;
};

export function Title({
    children,
    level,
    mark,
    underline,
    strong,
    italic,
    strikethrough,
    ...restProps
}: Readonly<TitleProps>) {
    const tagList: Array<TagMappingsValues> = generateTagList({
        mark,
        underline,
        strong,
        strikethrough,
        italic,
    });

    return (
        <TitleVariants level={level} {...restProps}>
            {tagList.reduce((accumulator, tag) => {
                return (
                    <TitleWrapper as={tag} key={tag}>
                        {accumulator}
                    </TitleWrapper>
                );
            }, children)}
        </TitleVariants>
    );
}
