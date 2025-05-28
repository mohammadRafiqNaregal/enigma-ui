import React from "react";
import { flexRender, Row } from "@tanstack/react-table";
import { StyledCell } from "../../table.styles";
import { IColumnMeta, ITableProps } from "../../table.types";

function TableRowCells<T>({
    row,
    rowHeight,
    columnClassName = "",
}: Pick<ITableProps<T>, "rowHeight" | "columnClassName"> & { row: Row<T> }) {
    return (
        <>
            {row
                .getVisibleCells()
                .map(({ id, column: { columnDef }, getContext }) => {
                    const {
                        align = "left",
                        cellClassName,
                        isActionColumn = false,
                    } = columnDef.meta as IColumnMeta<T>;
                    return (
                        <td key={id}>
                            <StyledCell
                                textAlign={align}
                                rowHeight={rowHeight}
                                className={columnClassName}
                            >
                                <div
                                    onClick={(e) => {
                                        if (isActionColumn) e.stopPropagation();
                                    }}
                                    className={cellClassName}
                                >
                                    {flexRender(columnDef.cell, getContext())}
                                </div>
                            </StyledCell>
                        </td>
                    );
                })}
        </>
    );
}

export default TableRowCells;
