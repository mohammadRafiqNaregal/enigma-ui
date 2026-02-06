import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ThemeProvider } from "@providers/themeProvider";
import { DescriptionBox } from "./descriptionBox";

const meta: Meta<typeof DescriptionBox> = {
    title: "Components/DescriptionBox",
    component: DescriptionBox,
};

export default meta;
type Story = StoryObj<typeof DescriptionBox>;

export const PlayGround: Story = {
    args: {
        size: "medium",
    },
    render: (args) => (
        <ThemeProvider>
            <DescriptionBox {...args} />
        </ThemeProvider>
    ),
};

export const Default: Story = {
    render: () => (
        <ThemeProvider>
            <DescriptionBox defaultValue="A design system for enterprise-level products. Create an efficient and enjoyable work experience." />
        </ThemeProvider>
    ),
};

export const Disabled: Story = {
    render: () => (
        <ThemeProvider>
            <DescriptionBox
                placeholder="Disabled TextArea based on disabled={true} prop"
                disabled
                showCount
            />
        </ThemeProvider>
    ),
};
export const AutoSize: Story = {
    render: () => (
        <ThemeProvider>
            <DescriptionBox
                placeholder="Autosize height based on content lines"
                autoSize
                showCount
            />
        </ThemeProvider>
    ),
};

export const ControlledSize: Story = {
    render: () => (
        <ThemeProvider>
            <DescriptionBox
                placeholder="Controlled height size based on the based on the number of rows. min rows=2 and max no. of rows = 5"
                autoSize={{ minRows: 2, maxRows: 5 }}
                showCount
            />
        </ThemeProvider>
    ),
};

export const LabelAndHelperText: Story = {
    render: () => (
        <ThemeProvider>
            <DescriptionBox
                label="Enter Description : "
                required
                helperText="This is some helper text"
            />
        </ThemeProvider>
    ),
};
