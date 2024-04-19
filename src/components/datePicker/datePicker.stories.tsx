import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Space, Divider } from "antd";
import { Dayjs } from "dayjs";
import { ThemeProvider } from "@providers/themeProvider";
import { DatePicker } from "./datePicker";

const disabledDate = (current: Dayjs) => {
    return current.date() === 1;
};

const weekFormat = "MM/DD";
const monthFormat = "YYYY/MM";

const meta: Meta<typeof DatePicker> = {
    title: "DatePicker",
    component: DatePicker,
};

export default meta;
type Story = StoryObj<typeof DatePicker>;

export const PlayGround: Story = {
    render: (args) => (
        <ThemeProvider>
            <DatePicker {...args} />
        </ThemeProvider>
    ),
};

export const Default: Story = {
    render: () => (
        <ThemeProvider>
            <DatePicker />
        </ThemeProvider>
    ),
};

export const Labels: Story = {
    render: () => (
        <ThemeProvider>
            <Space direction="horizontal" split={<Divider type="vertical" />}>
                <Space
                    direction="vertical"
                    size="middle"
                    style={{ width: 360 }}
                >
                    <Divider>Default</Divider>
                    <DatePicker
                        label="Pick Date"
                        helperText="This field is not required"
                    />
                    <DatePicker
                        label="Pick Date"
                        helperText="This field is not required"
                        open
                    />
                </Space>
                <Space
                    direction="vertical"
                    size="middle"
                    style={{ width: 360 }}
                >
                    <Divider>Required</Divider>
                    <DatePicker
                        label="Pick a Date"
                        helperText="This field is required"
                        required
                    />
                    <DatePicker
                        label="Pick a Date"
                        helperText="This field is required"
                        open
                        required
                    />
                </Space>
            </Space>
        </ThemeProvider>
    ),
};

export const DisabledDatePicker: Story = {
    render: () => (
        <ThemeProvider>
            <Space size={20} direction="horizontal">
                <DatePicker
                    placeholder="Disabled Date picker"
                    picker="date"
                    disabled
                />
                <DatePicker
                    picker="date"
                    placeholder="Disabled dates"
                    disabledDate={disabledDate}
                />
            </Space>
        </ThemeProvider>
    ),
};

export const DateFormats: Story = {
    render: () => (
        <ThemeProvider>
            <Space direction="vertical" size={12}>
                <DatePicker placeholder="MMMM YY" format="MMMM YY" />

                <DatePicker placeholder="MMM YY" format="MMM YY" />
                <DatePicker placeholder="MMM dd YY" format="MMM dd YY" />
                <DatePicker placeholder="MMM ddd YY" format="MMM ddd YY" />

                <DatePicker placeholder="MM/DD/YYYY" format="MM/DD/YYYY" />
                <DatePicker placeholder="M/D/YY" format="M/D/YY" />

                <DatePicker
                    picker="week"
                    format={weekFormat}
                    placeholder={weekFormat}
                />
                <DatePicker
                    placeholder={monthFormat}
                    format={monthFormat}
                    picker="month"
                />
            </Space>
        </ThemeProvider>
    ),
};

export const Sizes: Story = {
    render: () => (
        <ThemeProvider>
            <Space direction="vertical" size={12}>
                <DatePicker size="small" />
                <DatePicker size="middle" />
                <DatePicker size="large" />
            </Space>
        </ThemeProvider>
    ),
};

export const PickerPopupPlacement: Story = {
    render: () => (
        <ThemeProvider>
            <Space direction="vertical" size={400}>
                <Space direction="horizontal" size={100}>
                    <DatePicker
                        placement="bottomLeft"
                        placeholder="bottomLeft"
                    />
                    <DatePicker
                        placement="bottomRight"
                        placeholder="bottomRight"
                    />
                </Space>

                <Space direction="horizontal" size={100}>
                    <DatePicker placement="topLeft" placeholder="topLeft" />
                    <DatePicker placement="topRight" placeholder="topRight" />
                </Space>
            </Space>
        </ThemeProvider>
    ),
};

export const DatePickerTypes = {
    render: () => (
        <ThemeProvider>
            <Space direction="vertical" size={12}>
                <DatePicker />
                <DatePicker showTime />
                <DatePicker picker="week" />
                <DatePicker picker="month" />
                <DatePicker picker="quarter" />
                <DatePicker picker="year" />
            </Space>
        </ThemeProvider>
    ),
};
