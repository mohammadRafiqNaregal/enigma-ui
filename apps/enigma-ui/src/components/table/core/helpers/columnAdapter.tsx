import React, { ReactNode } from "react";
import { ColumnDef, createColumnHelper, Column } from "@tanstack/react-table";
import isEmpty from "lodash/isEmpty";
import { Checkbox } from "@components/checkbox";
import {
    rowSelectionCheckboxClass,
    selectBox,
} from "@components/table/table.styles";
import { TABLE_COL_MIN_WIDTH } from "@components/table/core/helpers/constants";
import {
    ColumnPinPosition,
    DataValue,
    IColumnPinState,
    ITableColumn,
} from "../../table.types";

const SELECT_BOX = "select-box";

const formatCellView = (cellView: ReactNode) => {
    if (typeof cellView === "number") return cellView;
    if (typeof cellView === "boolean") return String(cellView);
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
    enableMultiRowSelection?: boolean
): ColumnDef<T, ITableColumn<T>>[] => {
    const columnHelper = createColumnHelper<T>();
    const renderedColumns = columns.map((column) => {
        if (column.width)
            column.width = Math.max(column.width, TABLE_COL_MIN_WIDTH);

        return columnHelper.accessor(
            (rowData, index) => getCellView(column, rowData, index),
            {
                id: column.id,
                cell: (info) => info.getValue(),
                header: () => column.title,
                size: column.width,
                meta: {
                    ...column,
                    ...(!column?.align && { align: "left" }),
                },
            }
        ) as ColumnDef<T, ITableColumn<T>>;
    });

    if (enableMultiRowSelection) {
        return [
            columnHelper.display({
                id: SELECT_BOX,
                header: ({ table }) => (
                    <Checkbox
                        className={rowSelectionCheckboxClass}
                        checked={table.getIsAllPageRowsSelected()}
                        indeterminate={
                            !table.getIsAllPageRowsSelected() &&
                            table.getIsSomePageRowsSelected()
                        }
                        onChange={(e) => {
                            table.getToggleAllRowsSelectedHandler()(e);
                        }}
                    />
                ),
                cell: ({ row }) => (
                    <Checkbox
                        className={rowSelectionCheckboxClass}
                        checked={row.getIsSelected()}
                        disabled={!row.getCanSelect()}
                        onChange={(e) => {
                            row.getToggleSelectedHandler()(e);
                        }}
                    />
                ),
                size: TABLE_COL_MIN_WIDTH,
                meta: {
                    align: "left",
                    isActionColumn: true,
                    className: selectBox,
                    sortable: false,
                    width: TABLE_COL_MIN_WIDTH,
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

export const getPinState = <T,>(column: Column<T>): IColumnPinState => {
    const pinPosition = column.getIsPinned();

    const hasShadow =
        column.getIsLastColumn(ColumnPinPosition.left) ||
        column.getIsFirstColumn(ColumnPinPosition.right);

    return {
        pinPosition,
        leftOffset: column.getStart(ColumnPinPosition.left),
        rightOffset: column.getAfter(ColumnPinPosition.right),
        hasShadow,
        width: column.getSize(),
    };
};
