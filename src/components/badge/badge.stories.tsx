import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Col } from "@components/col";
import { Divider } from "@components/divider";
import { Row } from "@components/row";
import { ThemeProvider } from "@providers/themeProvider";
import { Badge } from "./badge";
import { BadgeSize, BadgeVariant } from "./badge.types";

const meta: Meta<typeof Badge> = {
    title: "Badge",
    component: Badge,
};

export default meta;

type Story = StoryObj<typeof Badge>;

const sampleText = "Label";

export const PlayGround: Story = {
    argTypes: {
        size: {
            description: "The pre-defined sizes of the badge.",
            options: [BadgeSize.small, BadgeSize.medium, BadgeSize.large],
            control: {
                type: "radio",
            },
            table: {
                defaultValue: { summary: BadgeSize.medium },
            },
        },
        variant: {
            description: "The variant of the badge.",
            options: [BadgeVariant.outlined, BadgeVariant.filled],
            control: {
                type: "radio",
            },
            table: {
                defaultValue: { summary: BadgeVariant.outlined },
            },
        },
        maxWidth: {
            description:
                "The maximum width of the badge. Will apply **ellipsis** when max-width is reached for the component",
            control: { type: "text" },
            table: {
                defaultValue: { summary: "none" },
            },
        },
        color: {
            description:
                "The color of the text in the badge. \n\n **NOTE:** When `variant` is set to *outlined*, this applies to both the text color and the border color.",
            control: { type: "color" },
            table: {
                defaultValue: { summary: "#5f259f" },
            },
        },
        backgroundColor: {
            description:
                "The background color of the badge. \n\n **NOTE:** Only applies when `variant` is set to *filled*.",
            control: { type: "color" },
            table: {
                defaultValue: { summary: "'#f9f0ff'" },
            },
        },
    },
    args: {
        variant: BadgeVariant.outlined,
    },
    render: (args) => (
        <ThemeProvider>
            <Badge {...args}>{sampleText}</Badge>
        </ThemeProvider>
    ),
};

export const Variants: Story = {
    render: () => (
        <ThemeProvider>
            {Object.values(BadgeVariant).map((badgeVariant) => {
                return (
                    <>
                        <Row align={"middle"}>
                            {Object.values(BadgeSize).map((badgeSize) => (
                                <Col
                                    span={2}
                                    key={`${badgeSize}-${badgeVariant}`}
                                >
                                    <Badge
                                        size={badgeSize}
                                        variant={badgeVariant}
                                    >
                                        {badgeVariant}
                                    </Badge>
                                </Col>
                            ))}
                        </Row>
                        <Divider></Divider>
                    </>
                );
            })}
        </ThemeProvider>
    ),
};

export const WithEllipsis: Story = {
    parameters: {
        docs: {
            description: {
                story: "The `WithEllipsis` story shows a badge with the text 'Label and Label', truncated with an ellipsis if it exceeds 50 pixels in width.",
            },
        },
    },
    render: () => (
        <ThemeProvider>
            <Row align={"middle"}>
                {Object.values(BadgeSize).map((badgeSize) => (
                    <Col span={2} key={`${badgeSize}-ellipsis`}>
                        <Badge size={badgeSize} maxWidth="50px">
                            Label and Label
                        </Badge>
                    </Col>
                ))}
            </Row>
        </ThemeProvider>
    ),
};
