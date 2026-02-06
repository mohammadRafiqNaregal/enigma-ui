import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, Space } from "antd";
import { ThemeProvider } from "@providers/themeProvider";
import { ToastConfig } from "./toast.types";
import { ToastStory } from "./toastStory";
import { Toast } from "./toast";

const meta: Meta<typeof ToastStory> = {
    component: ToastStory,
    title: "Components/Toast",
};

export default meta;

type Story = StoryObj<typeof ToastStory>;

export const PlayGround: Story = {
    render: (args) => {
        return <ToastStory {...args} />;
    },
};

export const ToastTypes: Story = {
    render: () => {
        return (
            <Space size={10} direction="vertical">
                <ToastStory type="success" />
                <ToastStory type="error" />
                <ToastStory type="info" />
                <ToastStory type="warning" />
                <ToastStory type="primary" />
                <ToastStory type="custom" />
            </Space>
        );
    },
};

export const MultipleThemes: Story = {
    render: () => {
        return (
            <ThemeProvider providerId="theme-1">
                <ThemeProvider
                    providerId="theme-2"
                    tokens={{
                        color: {
                            border: {
                                borderSuccess: "#dc6803",
                            },
                            bg: {
                                surface: {
                                    surfaceSuccess: "#fffaeb",
                                },
                            },
                            text: {
                                textSuccess: "#dc6803",
                            },
                        },
                    }}
                >
                    <Space size={10} direction="horizontal">
                        <Button
                            onClick={() =>
                                Toast.success({
                                    content: "Theme 1 toast",
                                    providerId: "theme-1",
                                })
                            }
                        >
                            Open toast with theme 1
                        </Button>

                        <Button
                            onClick={() =>
                                Toast.success({
                                    content: "Theme 2 toast",
                                    providerId: "theme-2",
                                })
                            }
                        >
                            Open toast with theme 2
                        </Button>
                    </Space>
                </ThemeProvider>
            </ThemeProvider>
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
            <Space size={10} direction="vertical">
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

export const DisableAutoDismiss: Story = {
    render: () => {
        return (
            <Space size={10} direction="vertical">
                <Button
                    onClick={() =>
                        Toast.success({
                            duration: -1,
                            content:
                                "This toast will not dismiss automatically!",
                        })
                    }
                >
                    Open toast
                </Button>
            </Space>
        );
    },
};

export const CloseToastProgrammatically: Story = {
    render: () => {
        const toastId = "my-toast";

        return (
            <Space size={10} direction="horizontal">
                <Button
                    onClick={() => {
                        Toast.success({
                            duration: -1,
                            content: "Please close me!",
                            key: toastId,
                        });
                    }}
                >
                    Open toast
                </Button>
                <Button
                    onClick={() => {
                        Toast.destroy(toastId);
                    }}
                >
                    Close toast
                </Button>
            </Space>
        );
    },
};
