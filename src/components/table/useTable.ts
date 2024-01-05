import { useEffect, useMemo, useRef, useState } from "react";
import { useReactTable, getCoreRowModel } from "@tanstack/react-table";
import { isEmpty } from "lodash";
import {
    getColumnsDefinitions,
    getColumnsVisibility,
} from "./core/helpers/columnAdapter";
import { ITableProps } from "./table.types";

export function useTable<T>({
    data,
    columns,
    hideColumns = [],
    pagination,
    onPageChange,
}: Pick<
    ITableProps<T>,
    "data" | "hideColumns" | "pagination" | "onPageChange" | "columns"
>) {
    const [showScrollShadow, setShowScrollShadow] = useState(false);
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
    };
}
