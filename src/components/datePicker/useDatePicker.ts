import { useCallback } from "react";
import { theme } from "antd";
import { getDateCellAdapter } from "./DatePicker.adapters";

export const useDatePicker = () => {
    const { token } = theme.useToken();

    const defaultDateCellRenderer = useCallback(getDateCellAdapter(token), [
        token,
    ]);

    return { defaultDateCellRenderer };
};
