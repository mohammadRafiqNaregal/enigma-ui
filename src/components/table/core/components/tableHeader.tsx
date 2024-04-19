import React from "react";
import { HeaderGroup, flexRender } from "@tanstack/react-table";
import { theme } from "antd";
import {
    StyledHeaderCell,
    StyledHeaderRow,
    StyledTableHead,
} from "../../table.styles";
import { IColumnMeta } from "../../table.types";

function TableHeader<T>({
    headers,
    stickyHeader,
}: {
    headers: HeaderGroup<T>[];
    stickyHeader?: boolean;
}) {
    const { token } = theme.useToken();
    return (
        <StyledTableHead token={token} stickyHeader={stickyHeader}>
            {headers.map((headerGroup) => (
                <StyledHeaderRow token={token} key={headerGroup.id}>
                    {headerGroup.headers.map(
                        ({ id, getContext, column: { columnDef } }) => {
                            const {
                                attributes,
                                ellipsis,
                                align = "left",
                                className,
                            } = columnDef.meta as IColumnMeta;
                            return (
                                <StyledHeaderCell
                                    token={token}
                                    {...(attributes ?? {})}
                                    className={className}
                                    key={id}
                                    textAlign={align}
                                    truncate={ellipsis}
                                >
                                    {flexRender(columnDef.header, getContext())}
                                </StyledHeaderCell>
                            );
                        }
                    )}
                </StyledHeaderRow>
            ))}
        </StyledTableHead>
    );
}

export default TableHeader;
