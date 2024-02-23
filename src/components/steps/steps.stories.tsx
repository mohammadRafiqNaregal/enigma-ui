import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Divider, Space } from "antd";
import { ThemeProvider } from "@providers/themeProvider";
import { Steps } from "./steps";

const meta: Meta<typeof Steps> = {
    title: "Steps",
    component: Steps,
};

export default meta;
type Story = StoryObj<typeof Steps>;

const dummyItems = [
    {
        title: "Objective",
    },
    {
        title: "Campaign Setup",
    },
    {
        title: "Targeting",
    },
    {
        title: "Build Experience",
    },
    {
        title: "Review & Publish",
    },
];

export const PlayGround: Story = {
    args: { items: dummyItems },
    render: (args) => (
        <ThemeProvider>
            <Steps {...args}></Steps>
        </ThemeProvider>
    ),
};

export const Default: Story = {
    render: () => (
        <ThemeProvider>
            <Space direction="vertical" size={20} style={{ width: "100%" }}>
                <Space
                    direction="vertical"
                    size="large"
                    style={{ width: "100%" }}
                >
                    <Divider>Default</Divider>
                    <Steps items={dummyItems} current={0} />
                </Space>
                <Space
                    direction="vertical"
                    size="large"
                    style={{ width: "100%" }}
                >
                    <Divider>With custom current</Divider>
                    <Steps items={dummyItems} current={2} />
                </Space>
                <Space
                    direction="vertical"
                    size="large"
                    style={{ width: "100%" }}
                >
                    <Divider>With Error</Divider>
                    <Steps items={dummyItems} current={2} status="error" />
                </Space>
            </Space>
            <Space
                direction="vertical"
                size={20}
                style={{
                    width: "100%",
                }}
            >
                <Space
                    direction="vertical"
                    size="large"
                    style={{ width: "100%" }}
                >
                    <Divider>With Size as small</Divider>
                    <Steps items={dummyItems} current={0} size="small" />
                </Space>
                <br />
                <Space
                    direction="vertical"
                    size="large"
                    style={{ width: "100%" }}
                >
                    <Steps items={dummyItems} current={2} size="small" />
                </Space>
                <br />
                <Space
                    direction="vertical"
                    size="large"
                    style={{ width: "100%" }}
                >
                    <Steps
                        items={dummyItems}
                        current={2}
                        size="small"
                        status="error"
                    />
                </Space>
            </Space>
        </ThemeProvider>
    ),
};

export const WithProgressIcons: Story = {
    render: () => (
        <ThemeProvider>
            <Space direction="vertical" size={20} style={{ width: "100%" }}>
                <Space
                    direction="vertical"
                    size="large"
                    style={{ width: "100%" }}
                >
                    <Divider>Default</Divider>
                    <Steps
                        items={dummyItems}
                        current={0}
                        showProgressIcon={true}
                    />
                </Space>
                <br />
                <Space
                    direction="vertical"
                    size="large"
                    style={{ width: "100%" }}
                >
                    <Divider>With custom current</Divider>
                    <Steps
                        items={dummyItems}
                        current={2}
                        showProgressIcon={true}
                    />
                </Space>
                <br />
                <Space
                    direction="vertical"
                    size="large"
                    style={{ width: "100%" }}
                >
                    <Divider>With Error</Divider>
                    <Steps
                        items={dummyItems}
                        current={2}
                        showProgressIcon={true}
                        status="error"
                    />
                </Space>
            </Space>
        </ThemeProvider>
    ),
};
