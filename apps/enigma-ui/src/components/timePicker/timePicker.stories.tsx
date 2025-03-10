import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Space } from "antd";
import dayjs from "dayjs";
import { ThemeProvider } from "@providers/themeProvider";
import { Link } from "@components/typography";
import { TimePicker } from "./timePicker";

const meta: Meta<typeof TimePicker> = {
    title: "TimePicker",
    component: TimePicker,
};

export default meta;
type Story = StoryObj<typeof TimePicker>;

export const PlayGround: Story = {
    render: (args) => {
        return <TimePicker {...args} />;
    },
};

export const Default: Story = {
    render: () => (
        <ThemeProvider>
            <TimePicker defaultValue={dayjs()} />
        </ThemeProvider>
    ),
};

export const Sizes: Story = {
    render: () => (
        <ThemeProvider>
            <Space wrap>
                <TimePicker format="h:mm:ss" size="large" />
                <TimePicker format="h:mm:ss" size="medium" />
                <TimePicker format="h:mm:ss" size="small" />
            </Space>
        </ThemeProvider>
    ),
};

export const TimeFormat: Story = {
    render: () => (
        <ThemeProvider>
            <Space direction="vertical">
                <Space>
                    <TimePicker
                        use12Hours
                        format="h:mm a"
                        placeholder="h:mm a"
                    />
                    <TimePicker format="H:mm" placeholder="H:mm" />
                    <TimePicker format="h:mm:ss a" placeholder="h:mm:ss a" />
                    <TimePicker format="HH:m:s" placeholder="HH:m:s" />
                </Space>
                <Link
                    target="_blank"
                    href="https://day.js.org/docs/en/display/format#list-of-all-available-formats"
                >
                    Available time formats
                </Link>
            </Space>
        </ThemeProvider>
    ),
};

export const Status: Story = {
    render: () => (
        <ThemeProvider>
            <Space direction="vertical">
                <TimePicker status="error" />
                <TimePicker status="default" />
            </Space>
        </ThemeProvider>
    ),
};

export const LabelAndHelperText: Story = {
    render: () => (
        <TimePicker
            required
            status="error"
            label="My timepicker"
            helperText="Please correct the error"
        />
    ),
};
