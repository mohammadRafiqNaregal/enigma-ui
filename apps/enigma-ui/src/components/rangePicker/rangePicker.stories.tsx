import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Space } from "antd";
import { Dayjs } from "dayjs";
import { RangePicker } from "./rangePicker";

const disabledDate = (current: Dayjs) => {
    return current.date() === 1;
};

const meta: Meta<typeof RangePicker> = {
    title: "Components/RangePicker",
    component: RangePicker,
};

export default meta;
type Story = StoryObj<typeof RangePicker>;

export const PlayGround: Story = {
    render: (args) => <RangePicker {...args} />,
};

export const DisabledRangePicker: Story = {
    render: () => (
        <Space direction="vertical">
            <RangePicker
                placeholder={["Disabled Range picker", "Disabled Range picker"]}
                picker="date"
                disabled
            />

            <RangePicker
                picker="date"
                placeholder={["Disabled dates", "Disabled dates"]}
                disabledDate={disabledDate}
            />
        </Space>
    ),
};

export const RangePickerTypes = {
    render: () => (
        <Space direction="vertical" size={12}>
            <RangePicker data-testid="test-range" />
            <RangePicker showTime />
            <RangePicker picker="time" />
            <RangePicker picker="week" />
            <RangePicker picker="month" />
            <RangePicker picker="quarter" />
            <RangePicker picker="year" />
        </Space>
    ),
};
