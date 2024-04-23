import React, { forwardRef, useMemo } from "react";
import { theme } from "antd";
import { BreadcrumbItemType } from "antd/es/breadcrumb/Breadcrumb";
import { Link } from "@components/typography";
import { colors } from "@css/variables";
import { ArrowRightIcon, HomeIcon, ForwardSlashIcon } from "@src/assets/icons";
import { getStyledBreadcrumb } from "./breadcrumb.styles";
import { BreadcrumbProps } from "./breadcrumb.types";

const BreadcrumbSeparators = {
    slash: <ForwardSlashIcon opacity={0.3} />,
    arrow: <ArrowRightIcon />,
};

export const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>(
    ({
        children,
        separator = "slash",
        items = [],
        highlightLast = true,
        ...rest
    }) => {
        const { token } = theme.useToken();

        const StyledBreadcrumb = useMemo(() => {
            return getStyledBreadcrumb(highlightLast, token);
        }, [highlightLast, token]);

        const itemsProp = useMemo<BreadcrumbItemType[]>(() => {
            const _items: BreadcrumbItemType[] = [
                {
                    href: "/",
                    title: <HomeIcon color={colors.gray500} />,
                },
                ...items,
            ];
            return _items.map(({ title, href, ...restItemProps }) => ({
                title: (
                    <Link
                        href={href}
                        className="enigma-breadcrumb-link"
                        strong
                        {...restItemProps}
                    >
                        {title}
                    </Link>
                ),
            }));
        }, [items]);

        return (
            <StyledBreadcrumb
                {...rest}
                separator={BreadcrumbSeparators[separator]}
                items={itemsProp}
            >
                {children}
            </StyledBreadcrumb>
        );
    }
);

Breadcrumb.displayName = "Breadcrumb";
