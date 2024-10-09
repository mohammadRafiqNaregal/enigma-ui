import { useEffect, useMemo, useRef, useState } from "react";
import {
    useReactTable,
    getCoreRowModel,
    RowSelectionState,
    Table,
} from "@tanstack/react-table";
import isEmpty from "lodash/isEmpty";
import {
    getColumnsDefinitions,
    getColumnsVisibility,
} from "./core/helpers/columnAdapter";
import {
    Direction,
    ITableProps,
    SortingState,
    RowSelectionType,
    IColumnMeta,
} from "./table.types";

export function useTable<T>({
    data,
    columns,
    hideColumns = [],
    pagination,
    onPageChange,
    onSort,
    selectionMode,
    onSelectionChange,
    rowUniqueKey,
    getCheckBoxState,
}: Pick<
    ITableProps<T>,
    | "data"
    | "hideColumns"
    | "pagination"
    | "onPageChange"
    | "columns"
    | "onSort"
    | "selectionMode"
    | "onSelectionChange"
    | "rowUniqueKey"
    | "getCheckBoxState"
>) {
    const [showScrollShadow, setShowScrollShadow] = useState(false);
    const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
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

    const updateInitalSelectedRows = () => {
        return getCheckBoxState
            ? data.reduce((selectedRows, currentRow) => {
                  selectedRows[currentRow?.[rowUniqueKey]] =
                      getCheckBoxState(currentRow).isSelected;
                  return selectedRows;
              }, {})
            : {};
    };

    const handleRowSelection = (
        table: Table<T>,
        actionRow: RowSelectionState
    ) => {
        let selectedRowsRecord = table.getState().rowSelection;
        selectedRowsRecord = { ...selectedRowsRecord, ...actionRow };
        const selectedRows = Object.keys(selectedRowsRecord).filter(
            (key) => selectedRowsRecord[key]
        );
        onSelectionChange?.(selectedRows, [actionRow]);
    };

    const toggleAllRowsSelection = (table: Table<T>, selection: boolean) => {
        const selectedRowsRecord = table.getState().rowSelection;
        const selectedRows = Object.keys(selectedRowsRecord).filter(
            (key) => selectedRowsRecord[key]
        );
        const action = table.getRowModel().rows.map((row) => {
            if (selection) selectedRows.push(row.id);
            return { [row.id]: selection };
        });
        onSelectionChange?.(selectedRows, action);
    };

    useEffect(() => {
        setRowSelection((prev) => {
            return { ...updateInitalSelectedRows(), ...prev };
        });
    }, [data]);

    const columnsDefinitions = useMemo(
        () =>
            getColumnsDefinitions<T>(
                columns,
                handleRowSelection,
                toggleAllRowsSelection,
                selectionMode === RowSelectionType.MULTI
            ),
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
            sortingState?.direction === Direction.ASC
                ? Direction.DESC
                : Direction.ASC;
        setSortingState({ columnIndex: columnIndex, direction: direction });
        const { id, dataKey } = columnsDefinitions[columnIndex]
            ?.meta as IColumnMeta<T>;
        onSort?.(direction, id ?? dataKey, data);
    }

    const table = useReactTable<T>({
        data,
        columns: columnsDefinitions,
        state: {
            columnVisibility,
            rowSelection,
        },
        enableMultiRowSelection: selectionMode === RowSelectionType.MULTI,
        enableRowSelection: (row) => !getCheckBoxState?.(row as T).isDisabled,
        getCoreRowModel: getCoreRowModel(),
        onRowSelectionChange: setRowSelection,
        getRowId: (originalRow) => originalRow?.[rowUniqueKey],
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
