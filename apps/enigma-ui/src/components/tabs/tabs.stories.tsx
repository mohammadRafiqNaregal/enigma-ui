import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { TabsProps } from "antd";
import { ThemeProvider } from "@providers/themeProvider";
import { Divider } from "@components/divider";
import { Row } from "@components/row";
import { Tabs } from "./tabs";
import { TabType } from "./tabs.types";

const meta: Meta<typeof Tabs> = {
    title: "Components/Tabs",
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
            <Tabs type={TabType.primary} items={tabItems} {...args} />
        </ThemeProvider>
    ),
};
export const Variants: Story = {
    render: () => (
        <ThemeProvider>
            <Row>
                <Divider>Tab with primary variant</Divider>
                <Tabs type={TabType.primary} items={tabItems} />
                <Divider>Tab with underlined variant</Divider>
                <Tabs type={TabType.underlined} items={tabItems} />
                <Divider>Tab with segmented variant</Divider>
                <Tabs type={TabType.segmented} items={tabItems} />
            </Row>
        </ThemeProvider>
    ),
};
