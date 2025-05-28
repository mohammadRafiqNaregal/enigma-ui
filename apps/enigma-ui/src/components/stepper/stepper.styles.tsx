import { css } from "@emotion/react";
import { css as className } from "@emotion/css";
import styled from "@emotion/styled";
import { ConsumerTokens, EnigmaTokens } from "@type/tokens";
import { fontWeight } from "@css/variables";
import {
    IStyledStepperContentProps,
    IStyledStepperItemProps,
    IStyledStepperProps,
    StepperStatus,
    IStyledStepperIconProps,
    IStyledStepperIconContainerProps,
    StepperOrientation,
    StatusType,
    StepperType,
} from "./stepper.types";
import { spacing } from "./stepperVariables";

const getLineColor = (status: StatusType, token: EnigmaTokens) => {
    switch (status) {
        case StepperStatus.default:
            return css`
                background-color: ${token.color?.border?.default};
            `;
        case StepperStatus.complete:
        case StepperStatus.active:
            return css`
                background-color: ${token.color?.border?.borderSuccessBold};
            `;
        case StepperStatus.pending:
            return css`
                background-color: ${token.color?.border?.borderCautionBold};
            `;
        case StepperStatus.error:
            return css`
                background-color: ${token.color?.border?.borderDangerBold};
            `;
    }
};

const getCSSValueByOrientation = (
    horizontalLayoutValue: string,
    verticalLayoutValue: string,
    orientation: keyof typeof StepperOrientation = StepperOrientation.horizontal
) =>
    orientation === StepperOrientation.horizontal
        ? horizontalLayoutValue
        : verticalLayoutValue;

const getLayoutForHorizontalStepper = (
    orientation: keyof typeof StepperOrientation,
    status: StatusType,
    token: EnigmaTokens
) => css`
    ::before {
        content: "";
        ${getLineColor(status, token)};
        width: ${getCSSValueByOrientation("100%", "2px", orientation)};
        height: ${getCSSValueByOrientation("2px", "100%", orientation)};
        z-index: 1;
    }
`;
export const StyledStepperContainer = styled.ul<IStyledStepperProps>`
    display: flex;
    flex-direction: ${({ orientation }) =>
        getCSSValueByOrientation("row", "column", orientation)};
    position: relative;
    align-items: baseline;
    justify-content: center;
    list-style: none;
    padding: 0;
    margin: 0;
    max-width: ${({ items, orientation, fullWidth = false }) =>
        getCSSValueByOrientation(
            fullWidth ? "100%" : `calc(8 * 10 * 2 * ${items?.length}px)`,
            "none",
            orientation
        )};

    height: fit-content;
    width: 100%;

    > li:first-of-type .enigma-stepper-icon-container {
        &:before {
            background-color: transparent;
        }
    }
`;
export const StyledStepperContent = styled.div<IStyledStepperContentProps>`
    display: flex;
    flex-direction: column;
    text-align: ${({ orientation }) =>
        orientation === "horizontal" ? "center" : "left"};
    justify-content: ${({ orientation }) =>
        getCSSValueByOrientation("center", "flex-start", orientation)};
    overflow-wrap: break-word;
    padding: 4px 10px;
`;
export const StyledStepperItemTitle = styled.div<IStyledStepperContentProps>`
    align-self: ${({ orientation }) =>
        getCSSValueByOrientation("center", "flex-start", orientation)};
    font-size: ${({ token }) => token?.fontSizeLG}px;
    font-weight: ${fontWeight.medium};
    margin-bottom: 8px;
    cursor: ${({ type }) =>
        type === StepperType.stepper ? "pointer" : "auto"};
`;
export const StyledStepperItemDescription = styled.div<IStyledStepperContentProps>`
    align-self: ${({ orientation }) =>
        getCSSValueByOrientation("center", "flex-start", orientation)};
    font-size: ${({ token }) => token?.fontSize}px;
    font-weight: ${fontWeight.normal};
`;
export const StyledStepperIconContainer = styled.div<IStyledStepperIconContainerProps>`
    display: flex;
    flex-direction: ${({ orientation }) =>
        getCSSValueByOrientation("row", "column", orientation)};
    position: relative;
    align-items: center;
    ${({ orientation, token, status = StepperStatus.default }) =>
        orientation === StepperOrientation.horizontal &&
        getLayoutForHorizontalStepper(orientation, status, token)};
    ::after {
        content: "";
        width: ${({ orientation }) =>
            getCSSValueByOrientation("100%", "2px", orientation)};
        height: ${({ orientation }) =>
            getCSSValueByOrientation("2px", "100%", orientation)};
        ${({ nextItemStatus = StepperStatus.default, token }) =>
            getLineColor(nextItemStatus, token)};
        left: ${({ orientation }) =>
            getCSSValueByOrientation(
                `calc(50% + ${spacing.spacingNormal}px)`,
                "50%",
                orientation
            )};
        top: ${({ orientation }) =>
            getCSSValueByOrientation(
                "50%",
                `calc(2 * ${spacing.spacingNormal}px)`,
                orientation
            )};
        z-index: 1;
    }
`;
export const StyledStepperIcon = styled.div<IStyledStepperIconProps>`
    margin: 8px;
    cursor: ${({ type }) =>
        type === StepperType.stepper ? "pointer" : "auto"};
    ${({ icon, status }) =>
        icon &&
        status === StepperStatus.default &&
        css`
            filter: grayscale(100%);
        `};
`;
export const StyledStepperItemContainer = styled.li<IStyledStepperItemProps>`
    position: relative;
    display: flex;
    flex: 1;
    min-width: ${({ orientation }) =>
        getCSSValueByOrientation("50px", "none", orientation)};
    flex-direction: ${({ orientation }) =>
        getCSSValueByOrientation("column", "row", orientation)};
    &:not(:last-child) {
        min-height: ${({ orientation }) =>
            getCSSValueByOrientation("120px", "136px", orientation)};
    }
`;

export const getStepperActiveIconClass = (token: ConsumerTokens) => className`
    stroke: ${token.color.border.borderSuccess};
    stroke-width: 1px;
`;
