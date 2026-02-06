import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ThemeProvider } from "@providers/themeProvider";
import { Pagination } from "./pagination";

const meta: Meta<typeof Pagination> = {
    title: "Components/Pagination",
    component: Pagination,
};

export default meta;
type Story = StoryObj<typeof Pagination>;

export const PlayGround: Story = {
    render: (args) => (
        <ThemeProvider>
            <Pagination total={50} {...args}></Pagination>
        </ThemeProvider>
    ),
};

export const Primary: Story = {
    render: () => (
        <ThemeProvider>
            <Pagination defaultCurrent={1} total={50}></Pagination>
        </ThemeProvider>
    ),
};

export const SizeChanger: Story = {
    render: () => (
        <ThemeProvider>
            <Pagination showSizeChanger total={500} />
        </ThemeProvider>
    ),
};

export const QuickJumper: Story = {
    render: () => (
        <ThemeProvider>
            <Pagination showQuickJumper total={500} />
        </ThemeProvider>
    ),
};

export const Disabled: Story = {
    render: () => (
        <ThemeProvider>
            <Pagination disabled total={500} />
        </ThemeProvider>
    ),
};
