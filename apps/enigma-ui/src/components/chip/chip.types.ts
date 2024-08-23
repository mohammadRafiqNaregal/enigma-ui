import { ReactNode, MouseEvent } from "react";
import { SizeKeys } from "@type/sizing";
import { EnigmaTokens } from "@type/tokens";

export interface ChipProps {
    disabled?: boolean;
    defaultSelected?: boolean;
    size?: SizeKeys;
    closeIcon?: ReactNode | boolean;
    prefix?: ReactNode;
    children: ReactNode;
    onClick?: (e: MouseEvent<HTMLElement>, selected?: boolean) => void;
    onClose?: (e: MouseEvent<HTMLElement>) => void;
}

export interface StyledChipProps {
    token: EnigmaTokens;
    hasPrefix: boolean;
    hasCloseIcon: boolean;
    hasOnClick: boolean;
    disabled?: boolean;
    selected?: boolean;
    size?: SizeKeys;
}

export interface ChipGroupProps {
    options: { value: string; label: ReactNode; size?: SizeKeys }[];
    onChange?: (e: MouseEvent<HTMLElement>, arr: []) => void;
}

export type StyledCloseIconContainerProps = Pick<StyledChipProps, "disabled">;
