import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Row, Col, Divider, Space } from "antd";
import { ThemeProvider } from "@providers/themeProvider";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { Text } from "@components/typography";
import { Switch } from "./switch";

const meta: Meta<typeof Switch> = {
    title: "Switch",
    component: Switch,
};

export default meta;
type Story = StoryObj<typeof Switch>;

export const PlayGround: Story = {
    render: (args) => (
        <ThemeProvider>
            <Switch {...args} />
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
                        <Switch />
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize}>
                        <Switch disabled />
                    </Col>
                </Row>
                <Divider orientation="left">Simple Label</Divider>
                <Row>
                    <Col span={GridColumnSize}>Enabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Switch />
                        <Text style={{ marginLeft: "8px" }}>
                            This is Enabled
                        </Text>
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Switch disabled />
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
                            <Switch />
                            <ComplexLabel />
                        </Row>
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Row align="top">
                            <Switch disabled />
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
                        <Switch checked />
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize}>
                        <Switch checked disabled />
                    </Col>
                </Row>
                <Divider orientation="left">Simple Label</Divider>
                <Row>
                    <Col span={GridColumnSize}>Enabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Switch checked></Switch>
                        <Text style={{ marginLeft: "8px" }}>
                            This is Enabled
                        </Text>
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Switch checked disabled />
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
                            <Switch checked />
                            <ComplexLabel />
                        </Row>
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Row align="top">
                            <Switch checked disabled />
                            <ComplexLabel />
                        </Row>
                    </Col>
                </Row>
            </Space>
        </ThemeProvider>
    ),
};
