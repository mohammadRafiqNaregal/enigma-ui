import React, { useState } from "react";
import { useArgs } from "storybook/preview-api";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Image } from "antd";
import { ThemeProvider } from "@providers/themeProvider";
import { Size } from "@type/sizing";
import { Button } from "@components/button";
import { Title, Text } from "@components/typography";
import { Modal } from "./modal";
type Story = StoryObj<typeof Modal>;

const meta: Meta<typeof Modal> = {
    title: "Components/Modal",
    component: Modal,
};

export default meta;

const PlaygroundModal = ({ ...args }) => {
    const { open, updateArgs } = args;
    const showModal = () => {
        updateArgs({ open: !open });
    };

    const handleOk = () => {
        updateArgs({ open: !open });
    };

    const handleCancel = () => {
        updateArgs({ open: !open });
    };

    const handleClose = () => updateArgs({ open: !open });

    return (
        <>
            <Button type="primary" onClick={showModal}>
                Open Modal
            </Button>
            <Modal
                {...args}
                onOk={handleOk}
                onCancel={handleCancel}
                open={open}
                onClose={handleClose}
            >
                <p>Some contents...</p>
                <p>Some contents...</p>
                <p>Some contents...</p>
            </Modal>
        </>
    );
};

export const PlayGround: Story = {
    args: {
        title: "Basic Modal",
    },
    render: (defaultArgs) => {
        const [args, updateArgs] = useArgs<typeof defaultArgs>();
        return (
            <ThemeProvider>
                <PlaygroundModal updateArgs={updateArgs} {...args} />
            </ThemeProvider>
        );
    },
};

const ModalWithCustomHeader = ({ size, open, onCancel, onConfirm }) => {
    return (
        <Modal
            size={size}
            open={open}
            onCancel={onCancel}
            onOk={onConfirm}
            title={
                <div
                    style={{
                        gap: "12px",
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    <Image src="/check-circle.svg" preview={false} width={56} />
                    <Title level={4} style={{ marginBlockStart: "0px" }}>
                        Blog post published!!
                    </Title>
                </div>
            }
        >
            <Text type="secondary">
                This blog post has been published. Team members will be able to
                edit this post and republish changes.
            </Text>
        </Modal>
    );
};

ModalWithCustomHeader.propTypes = {
    size: "medium",
    open: false,
    onCancel: () => {},
    onConfirm: () => {},
};

export const CustomModal: Story = {
    render: () => {
        const [isModalOpen, setIsModalOpen] = useState(false);
        const [size, setSize] = useState("");

        const handleCancel = () => {
            setIsModalOpen(false);
        };

        const handleConfirm = () => {
            setIsModalOpen(false);
        };

        const onButtonClick = (size) => {
            setSize(size);
            setIsModalOpen(true);
        };
        return (
            <ThemeProvider>
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "20px",
                        width: "250px",
                    }}
                >
                    <Button
                        type="primary"
                        onClick={() => onButtonClick("small")}
                    >
                        Open Modal with size small
                    </Button>
                    <Button
                        type="primary"
                        onClick={() => onButtonClick("medium")}
                    >
                        Open Modal with size medium
                    </Button>
                    <Button
                        type="primary"
                        onClick={() => onButtonClick("large")}
                    >
                        Open Modal with size large
                    </Button>
                </div>
                <ModalWithCustomHeader
                    size={size}
                    open={size !== Size.large && isModalOpen}
                    onCancel={handleCancel}
                    onConfirm={handleConfirm}
                />
                <LargeModal
                    open={size === Size.large && isModalOpen}
                    onCancel={handleCancel}
                    onConfirm={handleConfirm}
                />
            </ThemeProvider>
        );
    },
};

const LargeModal = ({ open, onCancel, onConfirm }) => {
    return (
        <>
            <Modal
                size="large"
                open={open}
                onCancel={onCancel}
                onOk={onConfirm}
                title={
                    <Text style={{ fontSize: "20px" }}>
                        Title will come here
                    </Text>
                }
            >
                <div style={{ height: "400px", paddingTop: "8px" }}>
                    <Text type="secondary">
                        Sub Title will come here. It can be in one line or two
                        lines.
                    </Text>
                </div>
            </Modal>
        </>
    );
};

LargeModal.propTypes = {
    open: false,
    onCancel: () => {},
    onConfirm: () => {},
};
