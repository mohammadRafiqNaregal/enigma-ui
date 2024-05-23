import { useEffect, useMemo, useRef, useState } from "react";
import { useReactTable, getCoreRowModel } from "@tanstack/react-table";
import { isEmpty } from "lodash";
import {
    getColumnsDefinitions,
    getColumnsVisibility,
} from "./core/helpers/columnAdapter";
import { Direction, ITableProps, SortingState } from "./table.types";

export function useTable<T>({
    data,
    columns,
    hideColumns = [],
    pagination,
    onPageChange,
    onSort,
}: Pick<
    ITableProps<T>,
    | "data"
    | "hideColumns"
    | "pagination"
    | "onPageChange"
    | "columns"
    | "onSort"
>) {
    const [showScrollShadow, setShowScrollShadow] = useState(false);
    const [sortingState, setSortingState] = useState<SortingState | null>(
        () => {
            if (onSort)
                return {
                    columnIndex: -1,
                    direction: Direction.DEFAULT,
                };
            return null;
        }
    );
    const { pageSize = 10, totalRows = -1, pageNumber = 1 } = pagination || {};
    const shouldPaginate = !isEmpty(pagination) && totalRows > pageSize;
    const tableContainer = useRef<HTMLDivElement>(null);
    const columnsDefinitions = useMemo(
        () => getColumnsDefinitions<T>(columns),
        [columns]
    );

    const columnVisibility = useMemo(
        () => getColumnsVisibility(hideColumns),
        [hideColumns]
    );

    useEffect(() => {
        if (tableContainer.current) {
            const { scrollWidth, clientWidth } = tableContainer.current;
            setShowScrollShadow(scrollWidth > clientWidth);
        }
    }, [hideColumns]);

    function handlePageChange(pageNumber: number, pageSize: number) {
        onPageChange?.({
            pageNumber,
            pageSize,
            offset: (pageNumber - 1) * pageSize,
        });
    }

    function handleSort(columnIndex: number) {
        const direction =
            sortingState?.columnIndex === columnIndex &&
            sortingState?.direction === "asc"
                ? Direction.DESC
                : Direction.ASC;
        setSortingState({ columnIndex: columnIndex, direction: direction });
        onSort?.(columns[columnIndex], direction);
    }

    const table = useReactTable<T>({
        data,
        columns: columnsDefinitions,
        state: {
            columnVisibility,
        },
        getCoreRowModel: getCoreRowModel(),
    });

    return {
        table,
        shouldPaginate,
        pageNumber,
        totalRows,
        pageSize,
        handlePageChange,
        showScrollShadow,
        tableContainer,
        handleSort,
        sortingState,
    };
}
