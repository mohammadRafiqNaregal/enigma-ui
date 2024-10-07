import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { UserOutlined } from "@phonepe/enigma-ui-icons";
import { ThemeProvider } from "@providers/themeProvider";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { Divider } from "@components/divider";
import { Title } from "@components/typography";
import { Tag } from "./tag";

const meta: Meta<typeof Tag> = {
    title: "Tag",
    component: Tag,
};

export default meta;

type Story = StoryObj<typeof Tag>;

const sampleText = "Label";

export const PlayGround: Story = {
    args: {
        type: "success",
    },
    render: (args) => (
        <ThemeProvider>
            <div>
                <Tag {...args}>{sampleText}</Tag>
            </div>
        </ThemeProvider>
    ),
};

export const States: Story = {
    render: () => (
        <ThemeProvider>
            <Title level={3}>Outlined</Title>
            <div style={{ display: "flex", gap: "8px" }}>
                <Tag type="success">Success</Tag>
                <Tag type="error">Error</Tag>
                <Tag type="pending">In Progress</Tag>
                <Tag type="info">Info</Tag>
            </div>

            <Divider></Divider>

            <Title level={3}>Solid</Title>
            <div style={{ display: "flex", gap: "8px" }}>
                <Tag variant="solid" type="success">
                    Success
                </Tag>
                <Tag variant="solid" type="error">
                    Error
                </Tag>
                <Tag variant="solid" type="pending">
                    In Progress
                </Tag>
                <Tag variant="solid" type="info">
                    Info
                </Tag>
            </div>

            <Divider></Divider>

            <Title level={3}>Sizes</Title>
            <Title level={5}>Extra Small</Title>
            <div style={{ display: "flex", gap: "8px" }}>
                <Tag size="xs" variant="solid" type="success">
                    Success Solid
                </Tag>
                <Tag size="xs" type="success">
                    Success Outline
                </Tag>
            </div>
            <Title level={5}>Small</Title>
            <div style={{ display: "flex", gap: "8px" }}>
                <Tag size="small" variant="solid" type="success">
                    Success Solid
                </Tag>
                <Tag size="small" type="success">
                    Success Outline
                </Tag>
            </div>

            <Divider></Divider>

            <Title level={3}>Corner Stuck</Title>
            <Title level={5}>Extra Small</Title>
            <div style={{ display: "flex", gap: "8px" }}>
                <Tag variant="cornerStuck" size="xs" type="info">
                    Recommended
                </Tag>
                <Tag variant="cornerStuck" size="xs" type="error">
                    Required
                </Tag>
            </div>
            <Title level={5}>Small</Title>
            <div style={{ display: "flex", gap: "8px" }}>
                <Tag variant="cornerStuck" size="small" type="info">
                    Recommended
                </Tag>
                <Tag variant="cornerStuck" size="small" type="error">
                    Required
                </Tag>
            </div>

            <Divider></Divider>

            <Title level={3}>With Prefix Icon</Title>
            <Tag type="success">
                <UserOutlined
                    color={useEnigmaToken().color.text.textSuccess}
                    width={16}
                    height={16}
                />
                <span>With Prefix</span>
            </Tag>
        </ThemeProvider>
    ),
};
