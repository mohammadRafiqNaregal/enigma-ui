import React from "react";
import { flexRender, Row } from "@tanstack/react-table";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { StyledCell } from "../../table.styles";
import { IColumnMeta, ITableProps } from "../../table.types";

function TableRowCells<T>({
    row,
    rowHeight,
    columnClassName = "",
}: Pick<ITableProps<T>, "rowHeight" | "columnClassName"> & { row: Row<T> }) {
    const token = useEnigmaToken();
    return (
        <>
            {row
                .getVisibleCells()
                .map(({ id, column: { columnDef }, getContext }) => {
                    const { align = "left", cellClassName } =
                        columnDef.meta as IColumnMeta;
                    return (
                        <td key={id}>
                            <StyledCell
                                token={token}
                                textAlign={align}
                                rowHeight={rowHeight}
                                className={columnClassName}
                            >
                                <div className={cellClassName}>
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
