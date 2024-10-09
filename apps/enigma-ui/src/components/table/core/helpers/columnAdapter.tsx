import React, { ReactNode } from "react";
import {
    ColumnDef,
    createColumnHelper,
    RowSelectionState,
    Table,
} from "@tanstack/react-table";
import isEmpty from "lodash/isEmpty";
import { Checkbox } from "@components/checkbox";
import { selectBox } from "@components/table/table.styles";
import { DataValue, ITableColumn } from "../../table.types";

const SELECT_BOX = "select-box";

const formatCellView = (cellView: ReactNode) => {
    if (typeof cellView === "number" || typeof cellView === "boolean")
        return cellView;

    if (isEmpty(cellView)) return "-";

    return cellView;
};

const getCellView = <T,>(
    column: ITableColumn<T>,
    rowData: T,
    index: number
): ReactNode => {
    if (column.dataKey) {
        const columnData = (rowData as Record<string, DataValue>)[
            column.dataKey
        ];

        // when `dataKey` and `textRenderer` both are available
        if (column.textRenderer) {
            return formatCellView(column.textRenderer(columnData, index));
        }
        // when only `dataKey` is available
        return formatCellView(columnData);
    } else if (column.renderer) {
        // when only `renderer` is available
        return formatCellView(column.renderer(rowData, index));
    }

    return formatCellView(null);
};

export const getColumnsDefinitions = <T,>(
    columns: ITableColumn<T>[],
    handleRowSelection: (table: Table<T>, actionRow: RowSelectionState) => void,
    toggleAllRowsSelection: (table: Table<T>, action: boolean) => void,
    enableMultiRowSelection?: boolean
): ColumnDef<T, ITableColumn<T>>[] => {
    const columnHelper = createColumnHelper<T>();
    const renderedColumns = columns.map(
        (column) =>
            columnHelper.accessor(
                (rowData, index) => getCellView(column, rowData as T, index),
                {
                    id: column.id,
                    cell: (info) => info.getValue(),
                    header: () => column.title,
                    meta: {
                        ...column,
                        ...(!column?.align && { align: "left" }),
                    },
                }
            ) as ColumnDef<T, ITableColumn<T>>
    );
    if (enableMultiRowSelection) {
        return [
            columnHelper.display({
                id: SELECT_BOX,
                header: ({ table }) => (
                    <Checkbox
                        {...{
                            checked: table.getIsAllRowsSelected(),
                            indeterminate:
                                !table.getIsAllRowsSelected() &&
                                table.getIsSomeRowsSelected(),
                            onChange: (e) => {
                                table.getToggleAllRowsSelectedHandler()(e);
                                toggleAllRowsSelection(table, e.target.checked);
                            },
                        }}
                    />
                ),
                cell: ({ table, row }) => (
                    <Checkbox
                        {...{
                            checked: row.getIsSelected(),
                            disabled: !row.getCanSelect(),
                            onChange: (e) => {
                                row.getToggleSelectedHandler()(e);
                                handleRowSelection(table, {
                                    [row.id]: e.target.checked,
                                });
                            },
                        }}
                    />
                ),
                meta: {
                    align: "left",
                    isActionColumn: true,
                    className: selectBox,
                    sortable: false,
                },
            }) as ColumnDef<T, ITableColumn<T>>,
            ...renderedColumns,
        ];
    }
    return renderedColumns;
};

export const getColumnsVisibility = (
    hiddenColumns: string[]
): Record<string, boolean> =>
    hiddenColumns.reduce(
        (columnsState, columnId) => {
            columnsState[columnId] = false;
            return columnsState;
        },
        {} as Record<string, boolean>
    );
