import { HTMLAttributes, ReactNode } from "react";

export interface CardHeaderProps {
    leadingIcon?: ReactNode;
    heading?: string;
    description?: string;
    trailingAction?: ReactNode;
    trailingActionSecondary?: ReactNode;
}

export interface ImageCardHeaderProps {
    heading?: string;
    description?: string;
}

export enum CardState {
    default = "default",
    active = "active",
    disabled = "disabled",
}

export type TCardState = keyof typeof CardState;

export interface BaseCardProps
    extends Omit<HTMLAttributes<HTMLDivElement>, "content"> {
    state?: TCardState;
    width?: string;
    className?: string;
}

export interface DefaultCardProps extends BaseCardProps {
    header?: CardHeaderProps;
    content?: ReactNode;
    footer?: ReactNode;
}

export interface ImageCardProps extends BaseCardProps {
    imageSrc: string;
    imageAlt?: string;
    heading?: string;
    description?: string;
    footer?: ReactNode;
}

export interface SlotCardProps extends BaseCardProps {
    content: ReactNode;
}

export enum CardVariant {
    DEFAULT = "default",
    IMAGE = "image",
    SLOT = "slot",
}

export interface CardProps
    extends Omit<HTMLAttributes<HTMLDivElement>, "content"> {
    variant?: CardVariant;
    state?: TCardState;
    width?: string;
    header?: CardHeaderProps;
    image?: string;
    imageAlt?: string;
    imageHeader?: ImageCardHeaderProps;
    content?: ReactNode;
    footer?: ReactNode;
    className?: string;
}

export interface StyledCardProps {
    state?: TCardState;
}

export interface StyledCardHeaderProps {
    hasLeadingIcon?: boolean;
}

export interface StyledCardImageProps {
    src: string;
    alt?: string;
}
