import { useCallback } from "react";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { getDateCellAdapter } from "./datePicker.adapters";

export const useDatePicker = () => {
    const token = useEnigmaToken();
    const defaultDateCellRenderer = useCallback(getDateCellAdapter(token), [
        token,
    ]);

    return { defaultDateCellRenderer };
};
