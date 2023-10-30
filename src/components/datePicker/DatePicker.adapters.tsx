import React from "react";
import { GlobalToken } from "antd";
import { Dayjs } from "dayjs";
import { StyledDateCell } from "./DatePicker.styles";
import { CellRenderInfo } from "./DatePicker.types";

export const getDateCellAdapter = (token: GlobalToken) => {
    const dateCellAdapter = (
        current: number | Dayjs,
        { today, type, originNode }: CellRenderInfo<Dayjs>
    ) => {
        if (type === "date" && current instanceof Object) {
            return (
                <StyledDateCell
                    className={originNode.props?.className}
                    primaryColor={token.colorPrimary}
                    isToday={current.isSame(today, "day")}
                >
                    {current.date()}
                </StyledDateCell>
            );
        }
        return originNode;
    };

    dateCellAdapter.displayName = "DateCellAdapter";
    return dateCellAdapter;
};
