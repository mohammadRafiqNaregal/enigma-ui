import React from "react";
import {
    RadioButtonCheckedFilled,
    AccessTimeFilled,
    ErrorFilled,
    StepBaseDefault,
} from "@phonepe/enigma-ui-icons";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import {
    StyledStepperItemContainer,
    StyledStepperContent,
    StyledStepperItemDescription,
    StyledStepperItemTitle,
    StyledStepperIconContainer,
    StyledStepperIcon,
} from "./stepper.styles";
import {
    IStepperItemBaseProps,
    StepperOrientation,
    StepperStatus,
    StepperType,
} from "./stepper.types";
import { StepperBaseActive } from "./stepperBaseActive";

export const StepperItem = ({
    label = "",
    description = "",
    icon = null,
    onClick,
    status = StepperStatus.default,
    className,
    style,
    orientation = StepperOrientation.horizontal,
    nextItemStatus,
    type = StepperType.stepper,
    ...props
}: IStepperItemBaseProps) => {
    const token = useEnigmaToken();

    const getStatusWiseIcon = (status: IStepperItemBaseProps["status"]) => {
        switch (status) {
            case StepperStatus.complete:
                return (
                    <RadioButtonCheckedFilled
                        color={token?.color?.icon?.iconSuccess}
                        size="large"
                        aria-label={`icon-${status}`}
                    />
                );
            case StepperStatus.pending:
                return (
                    <AccessTimeFilled
                        color={token?.color?.icon?.iconCaution}
                        size="large"
                        aria-label={`icon-${status}`}
                    />
                );
            case StepperStatus.error:
                return (
                    <ErrorFilled
                        color={token?.color?.icon?.iconDanger}
                        size="large"
                        aria-label={`icon-${status}`}
                    />
                );
            case StepperStatus.active:
                return (
                    <StepperBaseActive
                        width={32}
                        height={32}
                        aria-label={`icon-${status}`}
                    />
                );
            case StepperStatus.default:
                return (
                    <StepBaseDefault
                        color={token.color?.border?.default}
                        size="large"
                        aria-label={`icon-${status}`}
                    />
                );
            default:
                return <StepBaseDefault size="large" />;
        }
    };
    return (
        <>
            <StyledStepperItemContainer
                label={label}
                description={description}
                icon={icon}
                onClick={onClick}
                status={status}
                token={token}
                className={className}
                style={style}
                orientation={orientation}
                type={type}
                nextItemStatus={nextItemStatus}
                {...props}
            >
                <StyledStepperIconContainer
                    orientation={orientation}
                    status={status}
                    nextItemStatus={nextItemStatus}
                    token={token}
                    className="enigma-stepper-icon-container"
                >
                    <StyledStepperIcon icon={icon} status={status} type={type}>
                        {!icon ? getStatusWiseIcon(status) : <>{icon}</>}
                    </StyledStepperIcon>
                </StyledStepperIconContainer>

                <StyledStepperContent orientation={orientation} token={token}>
                    <StyledStepperItemTitle
                        token={token}
                        orientation={orientation}
                        type={type}
                    >
                        {label}
                    </StyledStepperItemTitle>
                    <StyledStepperItemDescription
                        token={token}
                        orientation={orientation}
                    >
                        {description}
                    </StyledStepperItemDescription>
                </StyledStepperContent>
            </StyledStepperItemContainer>
        </>
    );
};
