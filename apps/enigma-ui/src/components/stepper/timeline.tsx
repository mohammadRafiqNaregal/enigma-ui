import React, { useMemo } from "react";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { StyledStepperContainer } from "./stepper.styles";
import {
    ITimelineProps,
    StepperOrientation,
    StepperType,
} from "./stepper.types";
import { StepperItem } from "./stepperItem";
import { getNextItemStatus, getStatus } from "./stepperBase.util";
export const Timeline = ({
    items = [],
    orientation = StepperOrientation.horizontal,
    activeStep = 0,
    ...props
}: ITimelineProps) => {
    const token = useEnigmaToken();
    const timelineItems = useMemo(
        () =>
            items.map((item, index) => ({
                ...item,
                status: item.status ?? getStatus(index, items, activeStep),
            })),
        [items, activeStep]
    );
    return (
        <StyledStepperContainer
            orientation={orientation}
            token={token}
            items={items}
            {...props}
        >
            {timelineItems.map(
                (
                    { label, description, icon, key, status, ...props },
                    index
                ) => (
                    <StepperItem
                        key={key}
                        label={label}
                        description={description}
                        icon={icon}
                        status={status}
                        orientation={orientation}
                        nextItemStatus={getNextItemStatus(index, timelineItems)}
                        type={StepperType.timeline}
                        {...props}
                    />
                )
            )}
        </StyledStepperContainer>
    );
};
