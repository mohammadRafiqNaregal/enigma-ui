import React from "react";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { StyledStepperContainer } from "./stepper.styles";
import {
    IStepperProps,
    StepperOrientation,
    StepperType,
} from "./stepper.types";
import { StepperItem } from "./stepperItem";
import { getPrevItemStatus } from "./stepperBase.util";

export const Stepper = ({
    items = [],
    orientation = StepperOrientation.horizontal,
    ...props
}: IStepperProps) => {
    const token = useEnigmaToken();

    return (
        <StyledStepperContainer
            items={items}
            orientation={orientation}
            token={token}
            {...props}
        >
            {items.map(
                (
                    {
                        label,
                        description,
                        icon,
                        onClick,
                        status,
                        key,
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
                        prevItemStatus={getPrevItemStatus(index, items)}
                        type={StepperType.stepper}
                        {...props}
                    />
                )
            )}
        </StyledStepperContainer>
    );
};
