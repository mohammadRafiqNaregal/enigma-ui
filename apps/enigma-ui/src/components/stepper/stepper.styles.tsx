import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { EnigmaTokens } from "@type/tokens";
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
    orientation: keyof typeof StepperOrientation = StepperOrientation.horizontal,
    horizontalLayoutValue: string,
    verticalLayoutValue: string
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
        width: ${getCSSValueByOrientation(orientation, "100%", "2px")};
        height: ${getCSSValueByOrientation(orientation, "2px", "100%")};
        z-index: 1;
    }
`;
export const StyledStepperContainer = styled.ul<IStyledStepperProps>`
    display: flex;
    flex-direction: ${({ orientation }) =>
        getCSSValueByOrientation(orientation, "row", "column")};
    position: relative;
    align-items: baseline;
    justify-content: center;
    list-style: none;
    max-width: ${({ items, orientation }) =>
        getCSSValueByOrientation(
            orientation,
            `calc(8 * 10 * 2 * ${items?.length}px)`,
            "none"
        )};

    font-family: ${({ token }) => token?.fontFamily};
    height: fit-content;
    width: 100%;
    > li:last-of-type .enigma-stepper-icon-container {
        &:after {
            background-color: transparent;
        }
    }
    > li:first-of-type .enigma-stepper-icon-container {
        &:before {
            background-color: transparent;
        }
    }
`;
export const StyledStepperContent = styled.div<IStyledStepperContentProps>`
    display: flex;
    flex-direction: column;
    text-align: center;
    justify-content: ${({ orientation }) =>
        getCSSValueByOrientation(orientation, "center", "flex-start")};
    width: 90%;
    overflow-wrap: break-word;
    padding: 4px 10px;
`;
export const StyledStepperItemTitle = styled.div<IStyledStepperContentProps>`
    align-self: ${({ orientation }) =>
        getCSSValueByOrientation(orientation, "center", "flex-start")};
    font-family: ${({ token }) => token?.fontFamily};
    font-size: ${({ token }) => token?.fontSizeLG}px;
    font-weight: ${fontWeight.fontMedium};
    margin-bottom: 8px;
    cursor: ${({ type }) =>
        type === StepperType.stepper ? "pointer" : "auto"};
`;
export const StyledStepperItemDescription = styled.div<IStyledStepperContentProps>`
    align-self: center;
    font-family: ${({ token }) => token?.fontFamily};
    font-size: ${({ token }) => token?.fontSize}px;
    font-weight: ${fontWeight.fontNormal};
`;
export const StyledStepperIconContainer = styled.div<IStyledStepperIconContainerProps>`
    display: flex;
    flex-direction: ${({ orientation }) =>
        getCSSValueByOrientation(orientation, "row", "column")};
    position: relative;
    align-items: center;
    ${({ orientation, token, status = StepperStatus.default }) =>
        orientation === StepperOrientation.horizontal &&
        getLayoutForHorizontalStepper(orientation, status, token)};
    ::after {
        content: "";
        width: ${({ orientation }) =>
            getCSSValueByOrientation(orientation, "100%", "2px")};
        height: ${({ orientation }) =>
            getCSSValueByOrientation(orientation, "2px", "100%")};
        ${({ nextItemStatus = StepperStatus.default, token }) =>
            getLineColor(nextItemStatus, token)};
        left: ${({ orientation }) =>
            getCSSValueByOrientation(
                orientation,
                `calc(50% + ${spacing.spacingNormal}px)`,
                "50%"
            )};
        top: ${({ orientation }) =>
            getCSSValueByOrientation(
                orientation,
                "50%",
                `calc(2 * ${spacing.spacingNormal}px)`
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
        getCSSValueByOrientation(orientation, "50px", "none")};
    flex-direction: ${({ orientation }) =>
        getCSSValueByOrientation(orientation, "column", "row")};
    min-height: ${({ orientation }) =>
        getCSSValueByOrientation(orientation, "120px", "136px")};
`;
