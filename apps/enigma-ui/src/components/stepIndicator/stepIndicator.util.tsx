import React from "react";
import {
    CheckCircleOutlined,
    AlertCircleOutlined,
} from "@phonepe/enigma-ui-icons";
import type { EnigmaTokens } from "@type/tokens";
import { type SizeKeysV2, SizeV2 } from "@type/sizing";
import type {
    IStepIndicatorItem,
    StepIndicatorStatusType,
} from "./stepIndicator.types";
import { STEP_INDICATOR_STATUS } from "./stepIndicator.constants";

export const getStatusIcon = (
    token: EnigmaTokens,
    status: StepIndicatorStatusType,
    size: Extract<SizeKeysV2, "small" | "medium" | "large">
) => {
    const sizeMap: Record<typeof size, typeof size> = {
        small: SizeV2.small,
        medium: SizeV2.medium,
        large: SizeV2.medium,
    };

    const _size = sizeMap[size];

    switch (status) {
        case STEP_INDICATOR_STATUS.complete:
            return (
                <CheckCircleOutlined
                    size={_size}
                    color={token?.color?.icon?.default}
                    aria-label={`icon-${STEP_INDICATOR_STATUS.complete}`}
                />
            );
        case STEP_INDICATOR_STATUS.pending:
            return (
                <AlertCircleOutlined
                    size={_size}
                    color={token?.color?.icon?.iconDisabled}
                    aria-label={`icon-${STEP_INDICATOR_STATUS.pending}`}
                />
            );
        case STEP_INDICATOR_STATUS.error:
            return (
                <AlertCircleOutlined
                    size={_size}
                    color={token?.color?.icon?.iconDanger}
                    aria-label={`icon-${STEP_INDICATOR_STATUS.error}`}
                />
            );
        case STEP_INDICATOR_STATUS.active:
            return (
                <AlertCircleOutlined
                    size={_size}
                    color={token?.color?.icon?.default}
                    aria-label={`icon-${STEP_INDICATOR_STATUS.active}`}
                />
            );
        case STEP_INDICATOR_STATUS.default:
            return (
                <AlertCircleOutlined
                    size={_size}
                    color={token?.color?.icon?.default}
                    aria-label={`icon-${STEP_INDICATOR_STATUS.default}`}
                />
            );
    }
};

export const getStatus = (
    item: IStepIndicatorItem,
    index: number,
    current: number
) => {
    const validStatuses = Object.values(STEP_INDICATOR_STATUS);

    if (item.status) {
        if (!validStatuses.includes(item.status))
            return STEP_INDICATOR_STATUS.default;
        return item.status;
    }

    if (index < current) return STEP_INDICATOR_STATUS.complete;
    if (index === current) return STEP_INDICATOR_STATUS.active;
    return STEP_INDICATOR_STATUS.pending;
};
