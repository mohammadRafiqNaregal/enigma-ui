import React, { useCallback, useRef, useEffect, useState } from "react";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { Tooltip } from "@components/tooltip";
import {
    StyledStepIndicatorItemContainer,
    StyledStepIndicatorItemDescription,
    StyledStepIndicatorItemTitle,
    StyledStepIndicatorIcon,
} from "./stepIndicator.styles";
import type {
    IStepIndicatorItemProps,
    StepIndicatorStatusType,
} from "./stepIndicator.types";
import { getStatusIcon } from "./stepIndicator.util";

export const StepIndicatorItem = ({
    title,
    description = "",
    onClick,
    status,
    size,
    noIcon,
    ...props
}: IStepIndicatorItemProps) => {
    const token = useEnigmaToken();
    const titleRef = useRef<HTMLDivElement>(null);
    const descriptionRef = useRef<HTMLDivElement>(null);

    const [isTitleClamped, setIsTitleClamped] = useState(false);
    const [isDescriptionClamped, setIsDescriptionClamped] = useState(false);

    const getStatusWiseIcon = useCallback(
        (status: StepIndicatorStatusType) => getStatusIcon(token, status, size),
        [token]
    );

    useEffect(() => {
        const checkIfClamped = (element: HTMLDivElement | null) => {
            if (!element) return false;
            return element.scrollHeight > element.clientHeight;
        };
        setIsTitleClamped(checkIfClamped(titleRef.current));
        setIsDescriptionClamped(checkIfClamped(descriptionRef.current));
    }, [title, description, size]);

    const titleElement = (
        <StyledStepIndicatorItemTitle
            ref={titleRef}
            token={token}
            size={size}
            status={status}
        >
            {title}
        </StyledStepIndicatorItemTitle>
    );

    const descriptionElement = (
        <StyledStepIndicatorItemDescription
            ref={descriptionRef}
            token={token}
            size={size}
            status={status}
        >
            {description}
        </StyledStepIndicatorItemDescription>
    );

    return (
        <StyledStepIndicatorItemContainer
            onClick={onClick}
            token={token}
            size={size}
            status={status}
            {...props}
        >
            <StyledStepIndicatorIcon size={size} token={token} status={status}>
                {noIcon ? null : getStatusWiseIcon(status)}
            </StyledStepIndicatorIcon>

            <div>
                {isTitleClamped ? (
                    <Tooltip title={title}>{titleElement}</Tooltip>
                ) : (
                    titleElement
                )}
                {isDescriptionClamped ? (
                    <Tooltip title={description}>{descriptionElement}</Tooltip>
                ) : (
                    descriptionElement
                )}
            </div>
        </StyledStepIndicatorItemContainer>
    );
};
