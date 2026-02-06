import React from "react";
import { HelpCircleOutlined } from "@phonepe/enigma-ui-icons";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ThemeProvider } from "@providers/themeProvider";
import { Col } from "@components/col";
import { Row } from "@components/row";
import { InputWithTags } from "./inputWithTags";

const meta: Meta<typeof InputWithTags> = {
    title: "Components/InputWithTags",
    component: InputWithTags,
};

export default meta;
type Story = StoryObj<typeof InputWithTags>;

export const PlayGround: Story = {
    args: {
        label: "Users",
        helperText: "Please provide your full name",
        size: "medium",
        disabled: false,
        status: "default",
        placeholder: "Add users",
        tags: ["John", "Smith"],
    },
    render: (args) => (
        <ThemeProvider>
            <Row>
                <Col span={12}>
                    <InputWithTags {...args} />
                </Col>
            </Row>
        </ThemeProvider>
    ),
};
export const Default: Story = {
    render: () => (
        <ThemeProvider>
            <Row>
                <Col span={12}>
                    <InputWithTags
                        label="Users"
                        helperText="This is a hint text to help user."
                        placeholder="Add users"
                        suffix={<HelpCircleOutlined size="small" />}
                        tags={["John", "Smith"]}
                    />
                </Col>
            </Row>
        </ThemeProvider>
    ),
};

export const Required: Story = {
    render: () => (
        <ThemeProvider>
            <Row>
                <Col span={12}>
                    <InputWithTags
                        required
                        tags={["John", "Smith"]}
                        label="Users"
                        placeholder="Add users"
                        size="medium"
                    />
                </Col>
            </Row>
        </ThemeProvider>
    ),
};

export const Variants: Story = {
    render: () => (
        <ThemeProvider>
            <Col
                span={8}
                style={{
                    height: "400px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-around",
                }}
            >
                <InputWithTags
                    tags={["John", "Smith"]}
                    label="Middle"
                    placeholder="Add users"
                    size="medium"
                />
                <InputWithTags
                    tags={["John", "Smith"]}
                    label="Large"
                    placeholder="Add users"
                    size="large"
                />
                <InputWithTags
                    tags={["John", "Smith"]}
                    label="With error"
                    placeholder="Add users"
                    status="error"
                />

                <InputWithTags
                    tags={["John", "Smith"]}
                    label="With warning"
                    placeholder="Add users"
                    status="success"
                />
            </Col>
        </ThemeProvider>
    ),
};

export const Events: Story = {
    render: () => (
        <ThemeProvider>
            <Row gutter={16} align="middle">
                <Col span={12}>
                    <InputWithTags
                        label="Users"
                        placeholder="Add users"
                        tags={["John", "Smith"]}
                        helperText="Press enter to add and backspace to remove users"
                        onChange={(v) => {
                            window.alert(`${v.join(", ")} are added`);
                        }}
                        onTagRemove={(v) => {
                            window.alert(`${v} is removed`);
                        }}
                    />
                </Col>
            </Row>
        </ThemeProvider>
    ),
};
