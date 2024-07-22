import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Col } from "@components/col";
import { Row } from "@components/row";
import { ThemeProvider } from "@providers/themeProvider";
import { InputWithTags } from "./inputWithTags";

const meta: Meta<typeof InputWithTags> = {
    title: "InputWithTags",
    component: InputWithTags,
};

export default meta;
type Story = StoryObj<typeof InputWithTags>;

export const PlayGround: Story = {
    args: {
        label: "Users",
        helperText: "Please provide your full name",
        size: "middle",
        disabled: false,
        status: "",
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
                    <InputWithTags />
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
                        size="middle"
                    />
                </Col>
            </Row>
        </ThemeProvider>
    ),
};

export const Variants: Story = {
    render: () => (
        <ThemeProvider>
            <Row gutter={16} align="middle">
                <Col span={8}>
                    <InputWithTags
                        tags={["John", "Smith"]}
                        label="Small"
                        placeholder="Add users"
                        size="small"
                    />
                </Col>

                <Col span={8}>
                    <InputWithTags
                        tags={["John", "Smith"]}
                        label="Middle"
                        placeholder="Add users"
                        size="middle"
                    />
                </Col>

                <Col span={8}>
                    <InputWithTags
                        tags={["John", "Smith"]}
                        label="Large"
                        placeholder="Add users"
                        size="large"
                    />
                </Col>
            </Row>

            <Row gutter={16} align="middle">
                <Col span={12}>
                    <InputWithTags
                        tags={["John", "Smith"]}
                        label="With error"
                        placeholder="Add users"
                        status="error"
                    />
                </Col>

                <Col span={12}>
                    <InputWithTags
                        tags={["John", "Smith"]}
                        label="With warning"
                        placeholder="Add users"
                        status="warning"
                    />
                </Col>
            </Row>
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
