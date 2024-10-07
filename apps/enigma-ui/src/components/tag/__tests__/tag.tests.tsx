import React from "react";
import { css } from "@emotion/react";
import { render } from "@testing-library/react";
import { fontWeight } from "@css/variables";
import { baseTokens } from "@constants/tokens";
import { Tag } from "../tag";
import {
    IStyledTagProps,
    TagProps,
    TagSize,
    TagTypes,
    TagVariants,
} from "../tag.types";

type testCaseSchemaType = {
    props: Omit<TagProps, "children">;
    label: string;
    description: string;
};

const getTagStyles = ({
    token,
    size = "small",
    type = "info",
    variant = "outlined",
}: Omit<IStyledTagProps, "children">) => {
    const sizeStyles = css`
        height: ${size === "small" ? TagSize.small : TagSize.xs};
        font-weight: ${size === "small"
            ? fontWeight.fontBold
            : fontWeight.fontNormal};
    `;

    const tokenColors = {
        error: {
            text: token.color.text.textDanger,
            border: token.color.border.borderDanger,
            background: token.color.bg.fill.fillDanger,
            backgroundSubtler: token.color.bg.fill.fillDangerSubtler,
        },
        pending: {
            text: token.color.text.textCaution,
            border: token.color.border.borderCaution,
            background: token.color.bg.fill.fillCaution,
            backgroundSubtler: token.color.bg.fill.fillCautionSubtler,
        },
        success: {
            text: token.color.text.textSuccess,
            border: token.color.border.borderSuccess,
            background: token.color.bg.fill.fillSuccess,
            backgroundSubtler: token.color.bg.fill.fillSuccessSubtler,
        },
        info: {
            text: token.color.text.textInfo,
            border: token.color.border.borderInfo,
            background: token.color.bg.fill.fillInfo,
            backgroundSubtler: token.color.bg.fill.fillInfoSubtler,
        },
    };

    const variantStyles = {
        outlined: css`
            color: ${tokenColors[type].text};
            border: 1px solid ${tokenColors[type].border};
            background-color: ${tokenColors[type].backgroundSubtler};
        `,
        solid: css`
            color: ${token.color.text.textInverse};
            background-color: ${tokenColors[type].background};
        `,
        cornerStuck: css`
            color: ${token.color.text.textInverse};
            background-color: ${tokenColors[type].background};
            padding: 0 12px;
            border-radius: 8px 0 16px 0;
        `,
    };

    return css`
        ${sizeStyles};
        ${variantStyles[variant]}
    `;
};

const allCases: testCaseSchemaType[] = [];
Object.keys(TagSize).forEach((size) => {
    Object.keys(TagTypes).forEach((type) => {
        Object.keys(TagVariants).forEach((variant) => {
            allCases.push({
                props: { size, type, variant } as TagProps,
                label: "Pending Tag",
                description: `type is "${size},${type},${variant}"`,
            });
        });
    });
});

describe("Tag", () => {
    test(`renders correctly default state`, () => {
        const { getByText } = render(<Tag>Default Tag</Tag>);

        const tagElement = getByText("Default Tag");
        expect(tagElement).toBeInTheDocument();
        expect(tagElement).toHaveStyle(
            getTagStyles({ token: baseTokens }).styles
        );
    });
    allCases.forEach(({ props, label, description }) => {
        test(`renders correctly when ${description}`, () => {
            const { getByText } = render(<Tag {...props}>{label}</Tag>);

            const tagElement = getByText(label);
            expect(tagElement).toBeInTheDocument();
            expect(tagElement).toHaveStyle(
                getTagStyles({ token: baseTokens, ...props }).styles
            );
        });
    });
});
