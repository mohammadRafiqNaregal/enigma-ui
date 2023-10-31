import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Alert } from "antd";
import { ThemeProvider } from "@providers/themeProvider";
import { Loader } from "../loader";

const meta: Meta<typeof Loader> = {
    title: "Loader",
    component: Loader,
};

export default meta;
type Story = StoryObj<typeof Loader>;

export const Playground: Story = {
    render: (args) => (
        <ThemeProvider>
            <Loader {...args}>
                <Alert
                    message="Alert message title"
                    data-testid="alert-default"
                    description="Further details about the context of this alert."
                    type="info"
                />
            </Loader>
        </ThemeProvider>
    ),
};

export const SmallLoader: Story = {
    render: () => (
        <ThemeProvider>
            <Loader size="small" tip="Small Loader" />
        </ThemeProvider>
    ),
};

export const DefaultLoader: Story = {
    render: () => (
        <ThemeProvider>
            <Loader size="default" tip="Loading..." />
        </ThemeProvider>
    ),
};

export const LargeLoader: Story = {
    render: () => (
        <ThemeProvider>
            <Loader size="large" tip="Large Loader" />
        </ThemeProvider>
    ),
};
