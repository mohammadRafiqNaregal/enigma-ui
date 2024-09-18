import React from "react";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { StyledStepperContainer } from "./stepper.styles";
import {
    ITimelineProps,
    StepperOrientation,
    StepperType,
} from "./stepper.types";
import { StepperItem } from "./stepperItem";
import { getPrevItemStatus } from "./stepperBase.util";
export const Timeline = ({
    items = [],
    orientation = StepperOrientation.horizontal,
    className = "",
    style,
    ...props
}: ITimelineProps) => {
    const token = useEnigmaToken();

    return (
        <StyledStepperContainer
            className={className}
            style={style}
            orientation={orientation}
            token={token}
            items={items}
            {...props}
        >
            {items.map(
                (
                    { label, description, icon, status, className, style, key },
                    index
                ) => (
                    <StepperItem
                        key={key}
                        label={label}
                        description={description}
                        icon={icon}
                        status={status}
                        className={className}
                        style={style}
                        orientation={orientation}
                        prevItemStatus={getPrevItemStatus(index, items)}
                        type={StepperType.timeline}
                    />
                )
            )}
        </StyledStepperContainer>
    );
};
