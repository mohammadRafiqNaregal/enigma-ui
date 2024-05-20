import React from "react";
import styled from "@emotion/styled";
import type { Meta, StoryObj } from "@storybook/react";
import { Divider } from "antd";
import { Col } from "@components/col";
import { Row } from "@components/row";
import { ThemeProvider } from "@providers/themeProvider";
import { ImageIcon } from "@src/assets/icons";
import { Skeleton } from "./skeleton";

const RightAlignedContainer = styled.div`
    display: flex;
    justify-content: right;
`;

const meta: Meta<typeof Skeleton> = {
    title: "Skeleton",
    component: Skeleton,
};

export default meta;

type Story = StoryObj<typeof Skeleton>;

export const PlayGround: Story = {
    argTypes: {
        color: {
            description:
                "Background/Base colour of the Skeleton, on top of which the Shimmer Effect will take place.",
            control: { type: "color" },
        },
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
                    <ImageIcon
                        color="#b8b8b8"
                        style={{ width: "50%", height: "auto" }}
                    />
                </Skeleton>
            </Row>
        </ThemeProvider>
    ),
};
