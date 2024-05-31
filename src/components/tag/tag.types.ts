import { ReactNode, MouseEvent, DOMAttributes } from "react";
import { GlobalToken } from "antd";
import { Size } from "@src/types";

export type StyledTagProps = {
    token: GlobalToken;
    hasPrefix: boolean;
    hasCloseIcon: boolean;
    hasOnClick: boolean;
    color?: string;
    size?: keyof typeof Size;
};

export type CloseIconProps = {
    applyDefaultStyles?: boolean;
    token: GlobalToken;
};

export type DefaultIconProps = {
    size?: keyof typeof Size;
};

export type TagProps = Pick<DOMAttributes<HTMLSpanElement>, "onClick"> &
    Pick<StyledTagProps, "color" | "size"> & {
        children: ReactNode;
        onClose?: (e: MouseEvent<HTMLElement>) => void;
        closeIcon?: boolean | ReactNode;
        prefix?: ReactNode;
    };
