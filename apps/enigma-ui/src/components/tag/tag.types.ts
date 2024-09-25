import { ReactNode, MouseEvent, DOMAttributes } from "react";
import { SizeKeys } from "@type/sizing";
import { EnigmaTokens } from "@type/tokens";

export type StyledTagProps = {
    token: EnigmaTokens;
    hasPrefix: boolean;
    hasCloseIcon: boolean;
    hasOnClick: boolean;
    color?: string;
    size?: SizeKeys;
};

export type CloseIconProps = {
    applyDefaultStyles?: boolean;
    token: EnigmaTokens;
};

export type DefaultIconProps = {
    size?: SizeKeys;
};

export type TagProps = Pick<DOMAttributes<HTMLSpanElement>, "onClick"> &
    Pick<StyledTagProps, "color" | "size"> & {
        children: ReactNode;
        onClose?: (e: MouseEvent<HTMLElement>) => void;
        closeIcon?: boolean | ReactNode;
        prefix?: ReactNode;
    };
