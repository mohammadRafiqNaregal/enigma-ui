import React from "react";
import { Dayjs } from "dayjs";
import { EnigmaTokens } from "@type/tokens";
import { StyledDateCell } from "./datePicker.styles";
import { CellRenderInfo } from "./datePicker.types";

export const getDateCellAdapter = (token: EnigmaTokens) => {
    const dateCellAdapter = (
        current: string | number | Dayjs,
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
