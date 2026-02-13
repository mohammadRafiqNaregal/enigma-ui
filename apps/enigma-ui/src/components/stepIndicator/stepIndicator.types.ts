import { ReactNode } from "react";
import { type EnigmaTokens } from "@type/tokens";
import { type SizeKeysV2 } from "@type/sizing";
import { STEP_INDICATOR_STATUS } from "./stepIndicator.constants";

export type StepIndicatorStatusType = keyof typeof STEP_INDICATOR_STATUS;
export type StepIndicatorIcon = ReactNode | null;

export type StepIndicatorSize = Extract<
    SizeKeysV2,
    "small" | "medium" | "large"
>;

export interface IStepIndicatorProps
    extends React.OlHTMLAttributes<HTMLElement> {
    /** corresponding items for the steps */
    items?: IStepIndicatorItem[];
    /** To set the current step, counting from 0. You can overwrite this `state` by using status of `StepIndicatorItem` */
    current?: number;
    /** Size variant to use */
    size?: StepIndicatorSize;
    /** Hide all icons */
    noIcon?: boolean;
}

export interface IStepIndicatorItem {
    /** unique identifier for step */
    id?: React.Key;
    /** mandatory title of the step */
    title: string;
    /** optional description of the step */
    description?: ReactNode;
    /** Specify the status of current step, can be set to one of the
     * following values: default, active, complete, error, pending */
    status?: StepIndicatorStatusType;
    className?: string;
    onClick?: () => void;
}

export interface IStepIndicatorItemProps
    extends Omit<IStepIndicatorItem, "id">,
        Omit<React.LiHTMLAttributes<HTMLElement>, "onClick" | "title"> {
    size: StepIndicatorSize;
    status: StepIndicatorStatusType;
    noIcon?: boolean;
}

export interface StyledStepIndicatorItemContext {
    token: EnigmaTokens;
    size: StepIndicatorSize;
    status: StepIndicatorStatusType;
}
