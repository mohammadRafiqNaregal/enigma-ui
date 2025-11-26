/**
 * @description Deprecated: Use SizeV2 instead.
 */
export enum Size {
    small = "small",
    medium = "middle",
    large = "large",
}

export enum MappedSizeDefault {
    small = "small",
    medium = "default",
    large = "large",
}

/**
 * @description Deprecated:  Use SizeKeysV2 instead.
 */
export type SizeKeys = keyof typeof Size;

/**
 * @description Deprecated:  Use SizeHeightMappingsV2 instead.
 */
export const SizeHeightMappings: { [key in Size]: string } = {
    [Size.small]: "24px",
    [Size.medium]: "32px",
    [Size.large]: "40px",
};

// This is a new version of the Size enum and mappings,
// which includes additional sizes and is used in the new components.

export enum SizeV2 {
    xxsmall = "xxsmall",
    xsmall = "xsmall",
    small = "small",
    medium = "medium",
    large = "large",
    xlarge = "xlarge",
}

export type SizeKeysV2 = keyof typeof SizeV2;

export const SizeHeightMappingsV2: { [key in SizeV2]: string } = {
    [SizeV2.xxsmall]: "20px",
    [SizeV2.xsmall]: "24px",
    [SizeV2.small]: "28px",
    [SizeV2.medium]: "32px",
    [SizeV2.large]: "36px",
    [SizeV2.xlarge]: "40px",
};

export const CircleSizeHeightMappings: { [key in SizeV2]: number } = {
    [SizeV2.xxsmall]: 64,
    [SizeV2.small]: 200,
    [SizeV2.xsmall]: 160,
    [SizeV2.medium]: 240,
    [SizeV2.large]: 280,
    [SizeV2.xlarge]: 320,
};
