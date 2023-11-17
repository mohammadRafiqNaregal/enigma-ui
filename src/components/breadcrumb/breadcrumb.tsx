import React, { forwardRef, useMemo } from "react";
import { theme } from "antd";
import { BreadcrumbItemType } from "antd/es/breadcrumb/Breadcrumb";
import { Link } from "@components/typography";
import rightArrowIcon from "@src/assets/arrow-right.svg";
import forwardSlashIcon from "@src/assets/forward-slash.svg";
import homeIcon from "@src/assets/home.svg";
import { getStyledBreadcrumb } from "./breadcrumb.styles";
import { BreadcrumbProps } from "./breadcrumb.types";

const BreadcrumbSeparators = {
    slash: <img src={forwardSlashIcon} alt="/" />,
    arrow: <img src={rightArrowIcon} alt=">" />,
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
                    title: <img src={homeIcon} />,
                },
                ...items,
            ];
            return _items.map(({ title, href }) => ({
                title: (
                    <Link href={href} className="enigma-breadcrumb-link" strong>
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
