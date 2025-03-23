import React from "react";
import { OverlayTriggerState as State } from "@react-stately/overlays";
import { TriggerAction } from "./popover.types";

const usePopoverTrigger = (trigger: TriggerAction, state: State) => {
    const onClick = () => {
        state.toggle();
    };
    const onFocus = () => {
        state.setOpen(true);
    };
    const onBlur = () => {
        state.close();
    };
    const onMouseEnter = () => {
        state.open();
    };
    const onMouseLeave = () => {
        state.close();
    };

    return React.useMemo(() => {
        switch (trigger) {
            case "click":
                return { onClick };
            case "hover":
                return { onMouseEnter, onMouseLeave };
            case "focus":
                return { onFocus, onBlur };
            default:
                return {};
        }
    }, [trigger, state]);
};

export default usePopoverTrigger;
