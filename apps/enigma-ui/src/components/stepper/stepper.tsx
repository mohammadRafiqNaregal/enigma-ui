import React, { useMemo } from "react";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { StyledStepperContainer } from "./stepper.styles";
import {
    IStepperProps,
    StepperOrientation,
    StepperType,
} from "./stepper.types";
import { StepperItem } from "./stepperItem";
import { getNextItemStatus, getStatus } from "./stepperBase.util";

export const Stepper = ({
    items = [],
    orientation = StepperOrientation.horizontal,
    activeStep = 0,
    ...props
}: IStepperProps) => {
    const token = useEnigmaToken();

    const stepperItems = useMemo(
        () =>
            items.map((item, index) => ({
                ...item,
                status: item.status ?? getStatus(index, items, activeStep),
            })),
        [items, activeStep]
    );

    return (
        <StyledStepperContainer
            items={items}
            orientation={orientation}
            token={token}
            {...props}
        >
            {stepperItems.map(
                (
                    {
                        label,
                        description,
                        icon,
                        onClick,
                        key,
                        status,
                        ...props
                    },
                    index
                ) => (
                    <StepperItem
                        key={key}
                        label={label}
                        description={description}
                        icon={icon}
                        onClick={onClick}
                        status={status}
                        orientation={orientation}
                        nextItemStatus={getNextItemStatus(index, stepperItems)}
                        type={StepperType.stepper}
                        {...props}
                    />
                )
            )}
        </StyledStepperContainer>
    );
};
