import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { TabsProps } from "antd";
import { ThemeProvider } from "@providers/themeProvider";
import { Tabs } from "./tabs";

const meta: Meta<typeof Tabs> = {
    title: "Tabs",
    component: Tabs,
};

export default meta;
type Story = StoryObj<typeof Tabs>;

const tabItems: TabsProps["items"] = [
    {
        key: "1",
        label: "My Details",
        children: "Content of My details",
    },
    {
        key: "2",
        label: "Profile",
        children: "Content of Profile",
    },
    {
        key: "3",
        label: "Password",
        children: "Content of Password",
    },
    {
        key: "4",
        label: "Team",
        children: "Content of Team",
    },
    {
        key: "5",
        label: "Plan",
        children: "Content of Plan",
    },
    {
        key: "6",
        label: "Billing",
        children: "Content of Billing",
    },
    {
        key: "7",
        label: "Email",
        children: "Content of Email",
    },
    {
        key: "8",
        label: "Notifications",
        children: "Content of Notifications",
    },
    {
        key: "9",
        label: "Integrations",
        children: "Content of Integrations",
    },
    {
        key: "10",
        label: "API",
        children: "Content of API",
    },
];

export const PlayGround: Story = {
    render: (args) => (
        <ThemeProvider>
            <Tabs type="primary" items={tabItems} {...args} />
        </ThemeProvider>
    ),
};

export const Primary: Story = {
    render: () => (
        <ThemeProvider>
            <Tabs items={tabItems} type="primary" />
        </ThemeProvider>
    ),
};
export const Secondary: Story = {
    render: () => (
        <ThemeProvider>
            <Tabs items={tabItems} type="secondary" />
        </ThemeProvider>
    ),
};
export const Vertical: Story = {
    render: () => (
        <ThemeProvider>
            <Tabs type="primary" tabPosition="left" items={tabItems} />
        </ThemeProvider>
    ),
};
