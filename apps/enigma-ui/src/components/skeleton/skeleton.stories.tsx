import React, { useState } from "react";
import styled from "@emotion/styled";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Divider } from "antd";
import { AccessTimeFilled } from "@phonepe/enigma-ui-icons";
import { ThemeProvider } from "@providers/themeProvider";
import { Col } from "@components/col";
import { Row } from "@components/row";
import { Toggle } from "@components/toggle";
import { Title, Text } from "@components/typography";
import { Skeleton } from "./skeleton";

const RightAlignedContainer = styled.div`
    display: flex;
    justify-content: right;
`;

const meta: Meta<typeof Skeleton> = {
    title: "Components/Skeleton",
    component: Skeleton,
};

export default meta;

type Story = StoryObj<typeof Skeleton>;

export const PlayGround: Story = {
    argTypes: {
        active: {
            description: "Show shimmer effect",
            control: { type: "boolean" },
            defaultValue: true,
        },
        rows: {
            description: "Number of Skeleton Rows",
            control: { type: "number" },
            defaultValue: 1,
        },
        variant: {
            description:
                "Sets variant of Skeleton \n\n" +
                "default is <b>rectangular</b> \n\n" +
                "when variant  = text, height of skeleton will be 80%",
            control: { type: "radio" },
            defaultValue: "rectangular",
        },
    },
    render: (args) => (
        <ThemeProvider>
            <Row gutter={[0, 12]}>
                <Col span={24}>
                    <Skeleton {...args} />
                </Col>
            </Row>
        </ThemeProvider>
    ),
};

export const Basic: Story = {
    render: (args) => (
        <ThemeProvider>
            <Divider>Basic Skeleton (with multiple paragraphs)</Divider>
            <Row gutter={[16, 12]}>
                <Col span={8}>
                    <Skeleton {...args}>col-8</Skeleton>
                </Col>
                <Col span={20}>
                    <Skeleton {...args}>col-20</Skeleton>
                </Col>
                <Col span={16}>
                    <Skeleton {...args}>col-16</Skeleton>
                </Col>
                <Col span={12}>
                    <Skeleton {...args}>col-12</Skeleton>
                </Col>
            </Row>
        </ThemeProvider>
    ),
};

export const Complex: Story = {
    render: (args) => (
        <ThemeProvider>
            <Divider>
                Complex Skeleton (with avatar and multiple paragraphs)
            </Divider>
            <Row gutter={[24, 0]}>
                <Col span={2}>
                    <RightAlignedContainer>
                        <Skeleton
                            {...args}
                            style={{
                                borderRadius: "100%",
                                height: "50px",
                                width: "50px",
                            }}
                        />
                    </RightAlignedContainer>
                </Col>
                <Col span={22}>
                    <Row gutter={[16, 12]}>
                        <Col span={8}>
                            <Skeleton {...args} />
                        </Col>
                        <Col span={20}>
                            <Skeleton {...args} />
                        </Col>
                        <Col span={16}>
                            <Skeleton {...args} />
                        </Col>
                        <Col span={12}>
                            <Skeleton {...args} />
                        </Col>
                    </Row>
                </Col>
            </Row>
        </ThemeProvider>
    ),
};

export const Children: Story = {
    render: (args) => (
        <ThemeProvider>
            <Divider>
                Children inside Skeleton (image icon used as a child)
            </Divider>
            <Row>
                <Skeleton {...args} style={{ height: "100px", width: "100px" }}>
                    <AccessTimeFilled
                        color="#b8b8b8"
                        style={{ width: "50%", height: "auto" }}
                    />
                </Skeleton>
            </Row>
        </ThemeProvider>
    ),
};

export const TextVariant: Story = {
    render: (args) => {
        const [isLoading, setIsLoading] = useState(false);
        return (
            <ThemeProvider>
                <Divider>
                    Skeleton with variant=text adjusts its height dynamically
                    when used inside elements like (h1, h2, p, span etc...)
                </Divider>
                <Toggle onChange={setIsLoading} /> &nbsp; <Text>LOADING</Text>
                <Title level={1}>
                    {isLoading ? (
                        <Skeleton variant="text" {...args} />
                    ) : (
                        "I am Title level = 1 (h1)"
                    )}
                </Title>
                <Title level={2}>
                    {isLoading ? (
                        <Skeleton variant="text" {...args} />
                    ) : (
                        "I am Title level = 2 (h2)"
                    )}
                </Title>
                <Title level={3}>
                    {isLoading ? (
                        <Skeleton variant="text" {...args} />
                    ) : (
                        "I am Title level = 3 (h3)"
                    )}
                </Title>
                <Title level={4}>
                    {isLoading ? (
                        <Skeleton variant="text" {...args} />
                    ) : (
                        "I am Title level = 4 (h4)"
                    )}
                </Title>
                <Title level={5}>
                    {isLoading ? (
                        <Skeleton variant="text" {...args} />
                    ) : (
                        "I am Title level = 5 (h5)"
                    )}
                </Title>
                <Text>
                    {isLoading ? (
                        <Skeleton variant="text" {...args} />
                    ) : (
                        "I am default  Text"
                    )}
                </Text>
            </ThemeProvider>
        );
    },
};
