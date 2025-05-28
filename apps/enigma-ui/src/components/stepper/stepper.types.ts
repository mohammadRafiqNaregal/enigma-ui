import { ReactNode } from "react";
import { EnigmaTokens } from "@type/tokens";

export type StatusType = keyof typeof StepperStatus | "none";

export interface IStepperItemBaseProps
    extends React.LiHTMLAttributes<HTMLElement> {
    /**
     * Title of the step
     */
    label?: ReactNode;
    /**
     * description of the step
     */
    description?: ReactNode;
    /**
     * icon of the step
     */
    icon?: ReactNode;
    /**
     * redirects to the corresponding step if status is completed
     */
    onClick?: () => void;
    /**
     * To specify the status of current step, can be set to one of the following values: default, active, complete, error, pending
     */
    status?: keyof typeof StepperStatus;
    nextItemStatus?: StatusType;
    orientation?: keyof typeof StepperOrientation;
    key?: React.Key;
    type?: keyof typeof StepperType;
}

export interface IStepperItemProps
    extends Omit<
        IStepperItemBaseProps,
        "type" | "nextItemStatus" | "orientation"
    > {}

export interface ITimelineItemProps
    extends Omit<IStepperItemProps, "onClick" | "status"> {
    status?: keyof Omit<typeof StepperStatus, "error" | "pending">;
}

export interface IStepperProps extends React.OlHTMLAttributes<HTMLElement> {
    /**
     * corresponding items for the steps
     */
    items?: IStepperItemProps[];
    /**
     * orientation of the component - horizontal | vertical
     */
    orientation?: keyof typeof StepperOrientation;
    /**
     * To set the current step, counting from 0. You can overwrite this `state` by using status of `StepItem`
     */
    current?: number;
    fullWidth?: boolean;
}

export interface ITimelineProps extends Omit<IStepperProps, "items"> {
    /**
     * corresponding items for the steps
     */
    items?: ITimelineItemProps[];
}

export interface IStyledStepperIconContainerProps
    extends Pick<
        IStyledStepperItemProps,
        "status" | "orientation" | "nextItemStatus" | "token"
    > {}

export interface IStyledStepperIconProps
    extends Pick<IStyledStepperItemProps, "icon" | "status" | "type"> {}

export interface IStyledStepperItemProps extends IStepperItemBaseProps {
    token: EnigmaTokens;
}

export interface IStyledStepperContentProps
    extends Pick<IStyledStepperItemProps, "orientation" | "type"> {
    token: EnigmaTokens;
}

export interface IStyledStepperProps extends IStepperProps {
    token: EnigmaTokens;
}

export interface IStyledITimelineProps extends ITimelineProps {
    token: EnigmaTokens;
}

export enum StepperStatus {
    default = "default",
    active = "active",
    complete = "complete",
    error = "error",
    pending = "pending",
}

export enum StepperOrientation {
    vertical = "vertical",
    horizontal = "horizontal",
}

export enum StepperType {
    timeline = "timeline",
    stepper = "stepper",
}
