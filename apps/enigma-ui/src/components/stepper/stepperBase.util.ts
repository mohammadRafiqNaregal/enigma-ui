import {
    IStepperItemProps,
    ITimelineItemProps,
    StatusType,
} from "./stepper.types";

export const getPrevItemStatus = (
    index: number,
    items: IStepperItemProps[] | ITimelineItemProps[]
): StatusType => (index === 0 ? "none" : items[index - 1].status ?? "default");
