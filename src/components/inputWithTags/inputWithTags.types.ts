import { InputProps } from "@components/input/input.types";

type TagEvent =
    | React.KeyboardEvent<HTMLInputElement>
    | React.MouseEvent<HTMLElement, MouseEvent>;

export enum InputSize {
    Small = "small",
    Middle = "middle",
    Large = "large",
}

export interface InputWithTagsProps extends Omit<InputProps, "onChange"> {
    tags?: Array<string>;
    onChange?: (value: Array<string>, event: TagEvent) => void;
    onTagRemove?: (value: string, event: TagEvent) => void;
}
