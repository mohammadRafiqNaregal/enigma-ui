import React from "react";
import { InputProps } from "@components/input/input.types";
import { SizeKeys } from "@type/sizing";

type TagEvent =
    | React.KeyboardEvent<HTMLInputElement>
    | React.MouseEvent<HTMLElement, MouseEvent>;

export interface InputWithTagsProps
    extends Omit<InputProps, "onChange" | "size"> {
    size?: Exclude<SizeKeys, "small">;
    tags?: Array<string>;
    onChange?: (value: Array<string>, event: TagEvent) => void;
    onTagRemove?: (value: string, event: TagEvent) => void;
}
