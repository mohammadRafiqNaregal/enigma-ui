import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Row, Col, Divider, Space } from "antd";
import { ThemeProvider } from "@providers/themeProvider";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { Text } from "@components/typography";
import { Toggle } from "./toggle";

const meta: Meta<typeof Toggle> = {
    title: "Components/Toggle",
    component: Toggle,
};

export default meta;
type Story = StoryObj<typeof Toggle>;

export const PlayGround: Story = {
    render: (args) => (
        <ThemeProvider>
            <Toggle {...args} />
        </ThemeProvider>
    ),
};
const GridColumnSize = 2;

const ComplexLabel = () => {
    const token = useEnigmaToken();

    const complexLabelStyle: React.CSSProperties = {
        display: "flex",
        flexDirection: "column",
        marginLeft: token.marginXS,
    };

    return (
        <div style={complexLabelStyle}>
            <Text strong>Remember me</Text>
            <Text type="secondary">Save my login details for next time.</Text>
        </div>
    );
};

export const Default: Story = {
    render: () => (
        <ThemeProvider>
            <Space
                direction="vertical"
                size="small"
                style={{ display: "flex" }}
            >
                <Row>
                    <Col span={GridColumnSize}>Enabled</Col>
                    <Col span={GridColumnSize}>
                        <Toggle />
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize}>
                        <Toggle disabled />
                    </Col>
                </Row>
                <Divider orientation="left">Simple Label</Divider>
                <Row>
                    <Col span={GridColumnSize}>Enabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Toggle />
                        <Text style={{ marginLeft: "8px" }}>
                            This is Enabled
                        </Text>
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Toggle disabled />
                        <Text style={{ marginLeft: "8px" }}>
                            This is disabled
                        </Text>
                    </Col>
                </Row>
                <Divider orientation="left">Complex Label</Divider>
                <Row>
                    <Col span={GridColumnSize}>Enabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Row align="top">
                            <Toggle />
                            <ComplexLabel />
                        </Row>
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Row align="top">
                            <Toggle disabled />
                            <ComplexLabel />
                        </Row>
                    </Col>
                </Row>
            </Space>
        </ThemeProvider>
    ),
};

export const Checked: Story = {
    render: () => (
        <ThemeProvider>
            <Space
                direction="vertical"
                size="small"
                style={{ display: "flex" }}
            >
                <Row>
                    <Col span={GridColumnSize}>Enabled</Col>
                    <Col span={GridColumnSize}>
                        <Toggle checked />
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize}>
                        <Toggle checked disabled />
                    </Col>
                </Row>
                <Divider orientation="left">Simple Label</Divider>
                <Row>
                    <Col span={GridColumnSize}>Enabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Toggle checked></Toggle>
                        <Text style={{ marginLeft: "8px" }}>
                            This is Enabled
                        </Text>
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Toggle checked disabled />
                        <Text style={{ marginLeft: "8px" }}>
                            This is disabled
                        </Text>
                    </Col>
                </Row>
                <Divider orientation="left">Complex Label</Divider>
                <Row>
                    <Col span={GridColumnSize}>Enabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Row align="top">
                            <Toggle checked />
                            <ComplexLabel />
                        </Row>
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Row align="top">
                            <Toggle checked disabled />
                            <ComplexLabel />
                        </Row>
                    </Col>
                </Row>
            </Space>
        </ThemeProvider>
    ),
};
