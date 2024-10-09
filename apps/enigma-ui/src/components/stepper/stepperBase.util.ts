import {
    IStepperItemProps,
    ITimelineItemProps,
    StatusType,
    StepperStatus,
} from "./stepper.types";
//after
export const getNextItemStatus = (
    index: number,
    items: IStepperItemProps[] | ITimelineItemProps[]
): StatusType =>
    index === items.length - 1
        ? "none"
        : items[index + 1].status ?? StepperStatus.default;

export const getStatus = (
    index: number,
    items: IStepperItemProps[] | ITimelineItemProps[],
    current: number
) => {
    if (items[index].status) return items[index].status;
    if (index < current) return StepperStatus.complete;
    if (index === current) return StepperStatus.active;
    return StepperStatus.default;
};
