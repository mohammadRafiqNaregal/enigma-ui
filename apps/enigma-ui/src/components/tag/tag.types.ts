import { ConsumerTokens } from "@type/tokens";

export enum TagSize {
    small = "24px",
    xs = "16px",
}

export enum TagTypes {
    success = "success",
    error = "error",
    pending = "pending",
    info = "info",
    // disabled = "disabled",
    // primary = "primary",
    // brand = "brand",
}

export enum TagVariants {
    outlined = "outlined",
    solid = "solid",
    cornerStuck = "cornerStuck",
}

type RequiredSpanProps = Pick<
    React.HTMLAttributes<HTMLSpanElement>,
    "aria-label" | "className" | "style" | "id"
>;

export interface TagProps extends RequiredSpanProps {
    children: React.ReactNode;
    /**
     * Defines the types of tags that can be used to communicate different statuses or messages
     */
    type?: keyof typeof TagTypes;
    /**
     * Specifies predefined size options for tags
     */
    size?: keyof typeof TagSize;
    /**
     * Specifies different visual styles that a tag can adopt
     */
    variant?: keyof typeof TagVariants;
}

export interface IStyledTagProps extends TagProps {
    token: ConsumerTokens;
}
