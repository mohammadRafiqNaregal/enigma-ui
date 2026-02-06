import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Col, Divider, Row, Space } from "antd";
import { ThemeProvider } from "@providers/themeProvider";
import { Title, Text, Code, Footnote } from "./typography";

const meta: Meta<typeof Title> = {
    title: "Components/Typography",
    component: Title,
};

export default meta;

type TitleStory = StoryObj<typeof Title>;

export const DefaultTypography: TitleStory = {
    render: () => (
        <ThemeProvider>
            <Row style={{ display: "flex", gap: "50px" }}>
                <Col style={{ width: "30%" }}>
                    <Divider>Typography.Title</Divider>
                    <Title level={1}>This is a heading (h1)</Title>
                    <Title level={2}>This is a heading (h2)</Title>
                    <Title level={3}>This is a heading (h3)</Title>
                    <Title level={4}>This is a heading (h4)</Title>
                    <Title level={5}>This is a heading (h5)</Title>
                    <Title level={6}>This is a heading (h6)</Title>
                </Col>
                <Space direction="vertical" style={{ width: "25%" }}>
                    <Divider>Typography.Text</Divider>
                    <Text>default</Text>
                    <Text type="secondary">secondary</Text>
                    <Text type="success">success</Text>
                    <Text type="warning">warning</Text>
                    <Text type="danger">danger</Text>
                    <Text disabled>disabled</Text>
                    <Text mark>mark</Text>
                    <Text keyboard>keyboard</Text>
                    <Text underline>underline</Text>
                    <Text delete>delete</Text>
                    <Text strong>strong</Text>
                    <Text italic>italic</Text>
                    <Text copyable>copyable</Text>
                </Space>
                <Space
                    direction="vertical"
                    style={{ width: "25%", rowGap: "20px" }}
                >
                    <Row
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            rowGap: "10px",
                        }}
                    >
                        <Divider>Typography.Code</Divider>
                        <Code level={1}>This is a code (c1)</Code>
                        <Code level={2}>This is a code (c2)</Code>
                    </Row>
                    <Row
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            rowGap: "10px",
                        }}
                    >
                        <Divider>Typography.FootNote</Divider>
                        <Footnote>This is a Footnote</Footnote>
                        <Footnote strong>This is a strong Footnote</Footnote>
                    </Row>
                </Space>
            </Row>
        </ThemeProvider>
    ),
};
