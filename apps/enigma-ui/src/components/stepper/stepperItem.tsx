import React from "react";
import {
    RadioButtonCheckedFilled,
    AccessTimeFilled,
    ErrorFilled,
    StepBaseDefault,
} from "@phonepe/enigma-ui-icons";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { StepBaseActive } from "@assets/icons";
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

export const StepperItem = ({
    label = "",
    description = "",
    icon = null,
    onClick,
    status = StepperStatus.default,
    className,
    style,
    orientation = StepperOrientation.horizontal,
    prevItemStatus,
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
                        data-icon="radio-button-check-filled"
                    />
                );
            case StepperStatus.pending:
                return (
                    <AccessTimeFilled
                        color={token?.color?.icon?.iconCaution}
                        size="large"
                        data-icon="access-time-filled"
                    />
                );
            case StepperStatus.error:
                return (
                    <ErrorFilled
                        color={token?.color?.icon?.iconDanger}
                        size="large"
                        data-icon="error-filled"
                    />
                );
            case StepperStatus.active:
                //TODO: to be replaced with icon from enigma-ui-icon
                return (
                    <StepBaseActive
                        width={32}
                        height={32}
                        data-icon="error-filled"
                    />
                );
            case StepperStatus.default:
                return (
                    <StepBaseDefault
                        color={token.color?.border?.default}
                        size="large"
                        data-icon="error-filled"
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
                prevItemStatus={prevItemStatus}
                {...props}
            >
                <StyledStepperIconContainer
                    orientation={orientation}
                    status={status}
                    prevItemStatus={prevItemStatus}
                    token={token}
                    className="enigma-stepper-icon-container"
                >
                    <StyledStepperIcon icon={icon} status={status}>
                        {!icon ? getStatusWiseIcon(status) : <>{icon}</>}
                    </StyledStepperIcon>
                </StyledStepperIconContainer>

                <StyledStepperContent orientation={orientation} token={token}>
                    <StyledStepperItemTitle
                        token={token}
                        orientation={orientation}
                    >
                        {label}
                    </StyledStepperItemTitle>
                    <StyledStepperItemDescription token={token}>
                        {description}
                    </StyledStepperItemDescription>
                </StyledStepperContent>
            </StyledStepperItemContainer>
        </>
    );
};
