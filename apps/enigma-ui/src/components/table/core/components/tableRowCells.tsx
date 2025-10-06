import React, { MouseEvent } from "react";
import { flexRender, Row } from "@tanstack/react-table";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { getPinState } from "@components/table/core/helpers/columnAdapter";
import { StyledCell, StyledCellTd } from "../../table.styles";
import { IColumnMeta, ITableProps } from "../../table.types";

function TableRowCells<T>({
    row,
    rowHeight,
    columnClassName = "",
}: Pick<ITableProps<T>, "rowHeight" | "columnClassName"> & { row: Row<T> }) {
    const token = useEnigmaToken();
    const getCellProps = (isActionColumn: boolean, cellClassName?: string) => {
        return {
            onClick: (e: MouseEvent<HTMLDivElement>) => {
                if (isActionColumn) e.stopPropagation();
            },
            className: cellClassName,
        };
    };
    return (
        <>
            {row.getVisibleCells().map(({ id, column, getContext }) => {
                const {
                    align = "left",
                    cellClassName,
                    isActionColumn = false,
                    width,
                } = column.columnDef.meta as IColumnMeta<T>;

                return (
                    <StyledCellTd
                        key={id}
                        $width={width}
                        token={token}
                        pin={getPinState(column)}
                        className={columnClassName}
                    >
                        <StyledCell
                            textAlign={align}
                            rowHeight={rowHeight}
                            $width={width}
                            pin={getPinState(column)}
                        >
                            <div
                                {...getCellProps(isActionColumn, cellClassName)}
                            >
                                {flexRender(
                                    column.columnDef.cell,
                                    getContext()
                                )}
                            </div>
                        </StyledCell>
                    </StyledCellTd>
                );
            })}
        </>
    );
}

export default TableRowCells;
