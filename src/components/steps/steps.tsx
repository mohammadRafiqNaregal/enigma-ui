import React, { forwardRef } from "react";
import { Steps as AntdSteps } from "antd";
import { CurrentMark } from "./core/components/current";
import { ErrorMark } from "./core/components/error";
import { FinishedMark } from "./core/components/finished";
import { WaitMark } from "./core/components/wait";
import { StepsProps } from "./steps.types";

const iconsClassNames = {
    FINISHED: "icon-finish",
    IN_PROCESS: "icon-process",
    WAIT: "icon-wait",
    ERROR: "icon-error",
};

const stepIconStatus = {
    FINISH: "finish",
    IN_PROCESS: "process",
    WAIT: "wait",
    ERROR: "error",
};
const renderProgressDot: StepsProps["progressDot"] = (dot, { status }) => {
    switch (status) {
        case stepIconStatus.FINISH:
            return <FinishedMark className={iconsClassNames.FINISHED} />;
        case stepIconStatus.IN_PROCESS:
            return <CurrentMark className={iconsClassNames.IN_PROCESS} />;
        case stepIconStatus.WAIT:
            return <WaitMark className={iconsClassNames.WAIT} />;
        case stepIconStatus.ERROR:
            return <ErrorMark className={iconsClassNames.ERROR} />;
    }
};

const mapItemsWithClassName = (current, items) => {
    return items.map((ele, idx) => {
        let className = iconsClassNames.WAIT;
        if (idx < current) className = iconsClassNames.FINISHED;
        else if (idx === current) className = iconsClassNames.IN_PROCESS;
        return {
            ...ele,
            className,
        };
    });
};

export const Steps = forwardRef<HTMLElement, StepsProps>(
    ({
        items = [],
        current = 0,
        showProgressIcon = false,
        labelPlacement = "vertical",
        ...rest
    }) => {
        return (
            <AntdSteps
                items={
                    showProgressIcon
                        ? items
                        : mapItemsWithClassName(current, items)
                }
                progressDot={showProgressIcon && renderProgressDot}
                current={current}
                labelPlacement={labelPlacement}
                {...rest}
            ></AntdSteps>
        );
    }
);

Steps.displayName = "Steps";
