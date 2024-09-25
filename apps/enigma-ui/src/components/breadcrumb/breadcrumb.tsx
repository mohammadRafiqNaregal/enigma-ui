import React, { forwardRef, useMemo } from "react";
import { BreadcrumbItemType } from "antd/es/breadcrumb/Breadcrumb";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { Link } from "@components/typography";
import { ArrowRightIcon, ForwardSlashIcon } from "@assets/icons";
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
        const token = useEnigmaToken();

        const StyledBreadcrumb = useMemo(() => {
            return getStyledBreadcrumb(highlightLast, token);
        }, [highlightLast, token]);

        const itemsProp = useMemo<BreadcrumbItemType[]>(() => {
            return items.map(({ title, href, ...restItemProps }) => ({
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
