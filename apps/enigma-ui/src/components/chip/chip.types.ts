import {
    ReactNode,
    MouseEvent,
    ButtonHTMLAttributes,
    HTMLAttributes,
} from "react";
import { SizeKeys } from "@type/sizing";
import { EnigmaTokens } from "@type/tokens";

export interface ChipProps
    extends Omit<
        ButtonHTMLAttributes<HTMLButtonElement>,
        "prefix" | "onClick"
    > {
    disabled?: boolean;
    selected?: boolean;
    selectableWhenSuffix?: boolean;
    size?: SizeKeys;
    suffix?: ReactNode | boolean;
    prefix?: ReactNode;
    children: ReactNode;
    onClick?: (e: MouseEvent<HTMLElement>, selected?: boolean) => void;
    onSuffixClick?: (e: MouseEvent<HTMLElement>) => void;
}

export interface StyledChipProps {
    token: EnigmaTokens;
    hasPrefix: boolean;
    hasSuffix: boolean;
    hasOnClick: boolean;
    disabled?: boolean;
    selected?: boolean;
    size?: SizeKeys;
}

export type OptionType = {
    value: string;
    label: ReactNode;
} & Omit<ChipProps, "children">;

export interface ChipGroupProps
    extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
    options: OptionType[];
    multiple?: boolean;
    onChange?: (e: MouseEvent<HTMLElement>, arr: []) => void;
}

export type StyledSuffixContainerProps = Pick<StyledChipProps, "disabled">;
