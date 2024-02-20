import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Image } from "antd";
import { Button } from "@components/button";
import { Title, Text } from "@components/typography";
import { Modal } from "./modal";
import { ThemeProvider } from "../../providers/themeProvider";

type Story = StoryObj<typeof Modal>;

const meta: Meta<typeof Modal> = {
    title: "Modal",
    component: Modal,
};

export default meta;

const DefaultModal = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const showModal = () => {
        setIsModalOpen(true);
    };

    const handleOk = () => {
        setIsModalOpen(false);
    };

    const handleCancel = () => {
        setIsModalOpen(false);
    };

    return (
        <>
            <Button type="primary" onClick={showModal}>
                Open Modal
            </Button>
            <Modal
                title="Basic Modal"
                open={isModalOpen}
                onOk={handleOk}
                onCancel={handleCancel}
            >
                <p>Some contents...</p>
                <p>Some contents...</p>
                <p>Some contents...</p>
            </Modal>
        </>
    );
};

export const PlayGround: Story = {
    argTypes: {
        open: {
            control: {
                type: "boolean",
            },
        },
        title: {
            control: {
                type: "text",
            },
        },
    },
    args: {
        open: false,
        title: "Default title",
    },
    render: (args) => (
        <ThemeProvider>
            <Modal {...args} />
        </ThemeProvider>
    ),
};

export const Default: Story = {
    render: () => (
        <ThemeProvider>
            <DefaultModal />
        </ThemeProvider>
    ),
};

const ModalWithCustomHeader = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const showModal = () => {
        setIsModalOpen(true);
    };

    const handleCancel = () => {
        setIsModalOpen(false);
    };

    return (
        <>
            <Button type="primary" onClick={showModal}>
                Open Modal
            </Button>
            <Modal
                title={
                    <div>
                        <Image src="/check-circle.svg" preview={false} />
                    </div>
                }
                footer={
                    <div key="footer">
                        <Button type="primary">Delete</Button>
                        <Button type="secondary">Cancel</Button>
                    </div>
                }
                open={isModalOpen}
                onCancel={handleCancel}
            >
                <Title level={4}>Blog post published!!</Title>
                <Text type="secondary">
                    This blog post has been published. Team members will be able
                    to edit this post and republish changes.
                </Text>
            </Modal>
        </>
    );
};

export const Custom: Story = {
    render: () => (
        <ThemeProvider>
            <ModalWithCustomHeader />
        </ThemeProvider>
    ),
};
