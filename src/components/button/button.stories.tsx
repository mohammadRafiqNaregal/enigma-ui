import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Space } from "antd";
import { ThemeProvider } from "@providers/themeProvider";
import { Button } from "./button";

const meta: Meta<typeof Button> = {
    title: "Button",
    component: Button,
};

export default meta;
type Story = StoryObj<typeof Button>;

export const PlayGround: Story = {
    argTypes: {
        type: {
            options: [
                "primary",
                "secondary",
                "tertiary",
                "link",
                "text",
                "dashed",
            ],
        },
        size: {
            options: ["small", "regular", "medium", "large"],
        },
        disabled: {
            control: {
                type: "boolean",
            },
        },
    },
    args: {
        size: "medium",
        type: "primary",
        disabled: false,
    },
    render: (args) => (
        <ThemeProvider>
            <Button {...args}>Button</Button>
        </ThemeProvider>
    ),
};

export const Primary: Story = {
    render: () => (
        <ThemeProvider>
            <Space direction="vertical">
                <Button type="primary">Button</Button>
                <Button disabled type="primary">
                    Button
                </Button>
                <Button type="primary" error>
                    Button
                </Button>
            </Space>
        </ThemeProvider>
    ),
};

export const Secondary: Story = {
    render: () => (
        <ThemeProvider>
            <Space direction="vertical">
                <Button>Button</Button>
                <Button disabled>Button</Button>
                <Button error>Button</Button>
            </Space>
        </ThemeProvider>
    ),
};

export const Tertiary: Story = {
    render: () => (
        <ThemeProvider>
            <Space direction="vertical">
                <Button type="tertiary">Button</Button>
                <Button type="tertiary" disabled>
                    Button
                </Button>
                <Button type="tertiary" error>
                    Button
                </Button>
            </Space>
        </ThemeProvider>
    ),
};
export const Dashed: Story = {
    render: () => (
        <ThemeProvider>
            <Space direction="vertical">
                <Button type="dashed">Button</Button>
                <Button type="dashed" disabled>
                    Button
                </Button>
                <Button type="dashed" error>
                    Button
                </Button>
            </Space>
        </ThemeProvider>
    ),
};

export const Link: Story = {
    render: () => (
        <ThemeProvider>
            <Space direction="vertical">
                <Button type="link">Button</Button>
                <Button type="link" disabled>
                    Button
                </Button>
                <Button type="link" error>
                    Button
                </Button>
            </Space>
        </ThemeProvider>
    ),
};
