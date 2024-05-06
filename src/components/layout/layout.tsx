import React, { forwardRef, HTMLAttributes } from "react";
import { useHasComponent } from "@src/hooks/useHasComponent";
import {
    StyledContent,
    StyledHeader,
    StyledLayout,
    StyledSider,
} from "./layout.styles";
import { GeneratorProps } from "./layout.types";

const generator = ({ tagName: TagName, displayName }: GeneratorProps) => {
    const Adapter = forwardRef<HTMLElement, HTMLAttributes<HTMLElement>>(
        (props, ref) => <TagName ref={ref} {...props} />
    );

    Adapter.displayName = displayName;

    return Adapter;
};

const Layout = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
    (props, ref) => {
        const { children, ...others } = props;

        const hasSider = useHasComponent(children, Sider);
        const hasContent = useHasComponent(children, Content);

        return (
            <StyledLayout
                hasSider={hasSider}
                hasContent={hasContent}
                ref={ref}
                {...others}
            >
                {children}
            </StyledLayout>
        );
    }
);

Layout.displayName = "Layout";

const Header = generator({
    tagName: StyledHeader,
    displayName: "Header",
});

const Content = generator({
    tagName: StyledContent,
    displayName: "Content",
});

const Sider = generator({
    tagName: StyledSider,
    displayName: "Sider",
});

export { Content, Header, Sider };

export default Layout;
