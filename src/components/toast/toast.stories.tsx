import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Space } from "antd";
import { ToastConfig } from "./toast.types";
import { ToastStory } from "./toastStory";

const meta: Meta<typeof ToastStory> = {
    component: ToastStory,
    title: "Toast",
};

export default meta;

type Story = StoryObj<typeof ToastStory>;

export const Playground: Story = {
    render: (args) => {
        return <ToastStory {...args} />;
    },
};

export const ToastTypes: Story = {
    render: () => {
        return (
            <Space size={10} direction="horizontal">
                <ToastStory type="success" />
                <ToastStory type="error" />
                <ToastStory type="info" />
                <ToastStory type="warning" />
                <ToastStory type="custom" />
            </Space>
        );
    },
};

export const ToastPlacements: Story = {
    render: () => {
        const placements = [
            "topLeft",
            "topRight",
            "bottomLeft",
            "bottomRight",
            "top",
            "bottom",
        ];
        return (
            <Space size={10} direction="horizontal">
                {placements.map((placement) => (
                    <ToastStory
                        key={placement}
                        type="custom"
                        placement={placement as ToastConfig["placement"]}
                    />
                ))}
            </Space>
        );
    },
};
