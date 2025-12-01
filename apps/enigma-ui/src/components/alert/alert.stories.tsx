import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Space, Typography } from "antd";
import { ChevronRightOutlined } from "@phonepe/enigma-ui-icons";
import { ThemeProvider } from "@providers/themeProvider";
import { Button } from "@components/button";
import { Alert } from "./alert";

const meta: Meta<typeof Alert> = {
    title: "Components/Alert",
    component: Alert,
    tags: ["autodocs"],
    parameters: {
        docs: {
            title: "Alert Component",
            description: `The Alert component is used to display important information or messages.`,
            whenToUse: [
                "primary - for informational messages requiring medium visibility.",
                "neutral - for low-visibility alerts.",
                "success - for indicating successful actions or messages.",
                "warning - for indicating potentially unwanted actions or messages.",
                "error - for indicating error states or messages.",
            ],
            importList: ["Alert"],
            usage: `<Alert type="primary" />`,
        },
    },
};

export default meta;
type Story = StoryObj<typeof Alert>;

const DEFAULT_DESCRIPTION =
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam.";

const DEFAULT_MESSAGE = "We’ve just released a new feature";

export const PlayGround: Story = {
    args: {
        type: "warning",
        message: DEFAULT_MESSAGE,
        description: DEFAULT_DESCRIPTION,
    },
    render: (args) => {
        return (
            <ThemeProvider>
                <Alert {...args}></Alert>
            </ThemeProvider>
        );
    },
};

export const Variant: Story = {
    args: {
        message: DEFAULT_MESSAGE,
        description: DEFAULT_DESCRIPTION,
    },
    render: (args) => {
        return (
            <ThemeProvider>
                <Space direction="vertical" style={{ width: "100%" }}>
                    <Typography.Title level={3}>Success</Typography.Title>
                    <Alert type="success" {...args} />
                    <Typography.Title level={3}>Primary</Typography.Title>
                    <Alert type="primary" {...args} />
                    <Typography.Title level={3}>Warning</Typography.Title>
                    <Alert type="warning" {...args} />
                    <Typography.Title level={3}>Error</Typography.Title>
                    <Alert type="error" {...args} />
                    <Typography.Title level={3}>Neutral</Typography.Title>
                    <Alert type="neutral" {...args} />
                </Space>
            </ThemeProvider>
        );
    },
};

export const Actions: Story = {
    args: {
        message: DEFAULT_MESSAGE,
        description: DEFAULT_DESCRIPTION,
    },
    render: (args) => {
        return (
            <ThemeProvider>
                <Space direction="vertical" style={{ width: "100%" }}>
                    <Typography.Title level={3}>
                        Primary Action
                    </Typography.Title>
                    <Alert
                        {...args}
                        type="primary"
                        primaryAction={
                            <Button
                                size="medium"
                                type="hyperlink"
                                onClick={() => {}}
                                style={{ padding: 0 }}
                            >
                                Learn More
                            </Button>
                        }
                    />

                    <Typography.Title level={3}>
                        Primary Action without description
                    </Typography.Title>
                    <Alert
                        message={"We’ve just released a new feature"}
                        type="primary"
                        primaryAction={
                            <Button
                                size="medium"
                                type="hyperlink"
                                onClick={() => {}}
                                style={{ padding: 0 }}
                            >
                                Learn More
                            </Button>
                        }
                    />
                    <Typography.Title level={3}>
                        Primary and Secondary Action
                    </Typography.Title>
                    <Alert
                        {...args}
                        type="success"
                        primaryAction={
                            <Button
                                size="medium"
                                type="hyperlink"
                                onClick={() => {}}
                                style={{ padding: 0, color: "#027a48" }}
                            >
                                Learn More
                            </Button>
                        }
                        secondaryAction={
                            <Space>
                                <Button
                                    size="medium"
                                    type="hyperlink"
                                    icon={
                                        <div
                                            style={{
                                                display: "flex",
                                                justifyContent: "center",
                                            }}
                                        >
                                            <ChevronRightOutlined size="small" />
                                        </div>
                                    }
                                    iconPosition="end"
                                    data-testid="secondary-button"
                                    style={{ color: "#027a48" }}
                                >
                                    View Changes
                                </Button>
                            </Space>
                        }
                    />
                </Space>
            </ThemeProvider>
        );
    },
};

export const Closable: Story = {
    args: {
        message: DEFAULT_MESSAGE,
        description: DEFAULT_DESCRIPTION,
    },
    render: (args) => {
        return (
            <ThemeProvider>
                <Space direction="vertical" style={{ width: "100%" }}>
                    <Typography.Title level={3}>True</Typography.Title>
                    <Alert {...args} type="primary" />
                    <Typography.Title level={3}>False</Typography.Title>
                    <Alert {...args} type="primary" closable={false} />
                </Space>
            </ThemeProvider>
        );
    },
};

export const description: Story = {
    args: {
        message: DEFAULT_MESSAGE,
    },
    render: (args) => {
        return (
            <ThemeProvider>
                <Space direction="vertical" style={{ width: "100%" }}>
                    <Typography.Title level={3}>
                        With Description
                    </Typography.Title>
                    <Alert
                        {...args}
                        type="primary"
                        description={
                            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam."
                        }
                    />
                    <Typography.Title level={3}>
                        Without Description
                    </Typography.Title>
                    <Space direction="vertical" style={{ width: "100%" }}>
                        <Alert {...args} type="success" />
                        <Alert {...args} type="primary" />
                        <Alert {...args} type="neutral" />
                        <Alert {...args} type="warning" />
                        <Alert {...args} type="error" />
                    </Space>
                </Space>
            </ThemeProvider>
        );
    },
};
