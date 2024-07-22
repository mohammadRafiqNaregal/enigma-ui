import React, { useCallback, useMemo } from "react";
import { ArrowDownOutlined, ArrowUpOutlined } from "@ant-design/icons";
import { Header, HeaderGroup, flexRender } from "@tanstack/react-table";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import {
    StyledHeaderCell,
    StyledHeaderRow,
    StyledTableHead,
    FixedIcon,
    FloatingIcon,
} from "../../table.styles";
import { IColumnMeta, SortingState } from "../../table.types";

function ArrowIcon<T>({
    header,
    sortingState,
    handleSort,
    isActionColumn,
}: {
    header: Header<T, unknown>;
    sortingState: SortingState | null;
    handleSort: () => void;
    isActionColumn?: boolean;
}) {
    const isSortingColumn = sortingState?.columnIndex === header.index;
    const isAscDirection = isSortingColumn && sortingState.direction === "asc";
    const Icon = isSortingColumn
        ? isAscDirection
            ? ArrowUpOutlined
            : ArrowDownOutlined
        : ArrowUpOutlined;

    const iconClassName = isSortingColumn
        ? FixedIcon
        : !isActionColumn && FloatingIcon;
    return <Icon className={iconClassName || ""} onClick={handleSort} />;
}

function TableHeader<T>({
    headers,
    stickyHeader,
    handleSort,
    sortingState,
}: {
    headers: HeaderGroup<T>[];
    stickyHeader?: boolean;
    handleSort: (columnIndex: number) => void;
    sortingState: SortingState | null;
}) {
    const token = useEnigmaToken();

    const actionColumns = useMemo(() => {
        return headers.map((header) => {
            return header.headers.filter((columnHead) => {
                const columnMeta = columnHead.column.columnDef
                    ?.meta as IColumnMeta;
                return columnMeta?.isActionColumn;
            });
        });
    }, [headers]);

    const renderActionColumns = useCallback(() => {
        return (
            <colgroup>
                {actionColumns.map((columnHeads) =>
                    columnHeads.map((columnHead) => {
                        const columnMeta = columnHead.column.columnDef
                            ?.meta as IColumnMeta;
                        return (
                            <col
                                className={columnMeta?.className || ""}
                                key={columnHead.id}
                            />
                        );
                    })
                )}
            </colgroup>
        );
    }, [actionColumns]);

    return (
        <>
            {actionColumns.length > 0 && renderActionColumns()}
            <StyledTableHead token={token} stickyHeader={stickyHeader}>
                {headers.map((headerGroup) => (
                    <StyledHeaderRow token={token} key={headerGroup.id}>
                        {headerGroup.headers.map((header) => {
                            const {
                                id,
                                getContext,
                                column: { columnDef },
                            } = header;
                            const {
                                attributes,
                                ellipsis,
                                align = "left",
                                className,
                                isActionColumn = false,
                            } = columnDef.meta as IColumnMeta;
                            const handleSortClick = () => {
                                handleSort(header.index);
                            };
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
                                    {sortingState && (
                                        <ArrowIcon
                                            header={header}
                                            sortingState={sortingState}
                                            handleSort={handleSortClick}
                                            isActionColumn={isActionColumn}
                                        />
                                    )}
                                </StyledHeaderCell>
                            );
                        })}
                    </StyledHeaderRow>
                ))}
            </StyledTableHead>
        </>
    );
}

export default TableHeader;
