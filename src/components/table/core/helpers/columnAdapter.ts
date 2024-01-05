import { ReactNode } from "react";
import { ColumnDef, createColumnHelper } from "@tanstack/react-table";
import { isEmpty } from "lodash";
import { DataValue, ITableColumn } from "../../table.types";

const formatCellView = (cellView: ReactNode) => {
    if (cellView === 0) return 0;

    if (isEmpty(cellView)) return "-";

    return cellView;
};

const getCellView = <T>(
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

export const getColumnsDefinitions = <T>(
    columns: ITableColumn<T>[]
): ColumnDef<T, ITableColumn<T>>[] => {
    const columnHelper = createColumnHelper();
    return columns.map(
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
