import React, { useState, useMemo } from "react";
import styled from "@emotion/styled";
import type { Meta, StoryObj } from "@storybook/react";
import { Col, Divider, Row, Space } from "antd";
import { Text } from "@components/typography";
import { ThemeProvider } from "@providers/themeProvider";
import { Radio } from "./radio";

const meta: Meta<typeof Radio> = {
    title: "Radio",
    component: Radio,
};

export default meta;

type Story = StoryObj<typeof Radio>;

export const PlayGround: Story = {
    argTypes: {
        checked: {
            control: {
                type: "boolean",
            },
        },
        disabled: {
            control: {
                type: "boolean",
            },
        },
    },
    args: {
        checked: false,
        disabled: false,
    },
    render: (args) => (
        <ThemeProvider>
            <Radio {...args} />
        </ThemeProvider>
    ),
};

const GridColumnSize = 2;

const ComplexLabel = () => {
    const Wrapper = styled.div`
        display: flex;
        flex-direction: column;
    `;

    return (
        <Wrapper>
            <Text strong>Remember me</Text>
            <Text type="secondary">Save my login details for next time.</Text>
        </Wrapper>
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
                        <Radio />
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize}>
                        <Radio disabled />
                    </Col>
                </Row>
                <Divider orientation="left">Simple Label</Divider>
                <Row>
                    <Col span={GridColumnSize}>Enabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Radio>opt in for updates</Radio>
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Radio disabled>uncheck me if you can</Radio>
                    </Col>
                </Row>
                <Divider orientation="left">Complex Label</Divider>
                <Row>
                    <Col span={GridColumnSize}>Enabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Row align="top">
                            <Radio />
                            <ComplexLabel />
                        </Row>
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Row align="top">
                            <Radio disabled />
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
                        <Radio checked />
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize}>
                        <Radio checked disabled />
                    </Col>
                </Row>
                <Divider orientation="left">Simple Label</Divider>
                <Row>
                    <Col span={GridColumnSize}>Enabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Radio checked>opt in for updates</Radio>
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Radio checked disabled>
                            uncheck me if you can
                        </Radio>
                    </Col>
                </Row>
                <Divider orientation="left">Complex Label</Divider>
                <Row>
                    <Col span={GridColumnSize}>Enabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Row align="top">
                            <Radio checked />
                            <ComplexLabel />
                        </Row>
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Row align="top">
                            <Radio checked disabled />
                            <ComplexLabel />
                        </Row>
                    </Col>
                </Row>
            </Space>
        </ThemeProvider>
    ),
};

export const RadioApplication = ({ isDisabled }: { isDisabled: boolean }) => {
    const options = useMemo(() => ["Apple", "Banana", "Cherry"], []);
    const [value1, setValue1] = useState<string>();
    const [value2, setValue2] = useState<string>();
    const [value3, setValue3] = useState<string>();
    console.log("disabled value", isDisabled);

    return (
        <Space direction="vertical" size="middle" style={{ display: "flex" }}>
            <Divider orientation="left">Simple Radio Group</Divider>
            <Row>
                <Text>Selected: {value1}</Text>
            </Row>
            <Row>
                <Radio.Group
                    options={options}
                    value={value1}
                    disabled={isDisabled}
                    onChange={(e) => setValue1(e.target.value)}
                >
                    {options.map((fruit) => (
                        <Row key={fruit}>
                            <Radio value={fruit}>{fruit}</Radio>
                        </Row>
                    ))}
                </Radio.Group>
            </Row>
            <Divider orientation="left">Button Type Radio Group</Divider>
            <Row>
                <Text>Selected: {value2}</Text>
            </Row>
            <Row>
                <Radio.Group
                    options={options}
                    value={value2}
                    onChange={(e) => setValue2(e.target.value)}
                    disabled={isDisabled}
                    optionType="button"
                >
                    {options.map((fruit) => (
                        <Row key={fruit}>
                            <Radio value={fruit}>{fruit}</Radio>
                        </Row>
                    ))}
                </Radio.Group>
            </Row>
            <Divider orientation="left">Button Type Solid Radio Group</Divider>
            <Row>
                <Text>Selected: {value3}</Text>
            </Row>
            <Row>
                <Radio.Group
                    options={options}
                    value={value3}
                    onChange={(e) => setValue3(e.target.value)}
                    disabled={isDisabled}
                    optionType="button"
                    buttonStyle="solid"
                >
                    {options.map((fruit) => (
                        <Row key={fruit}>
                            <Radio value={fruit}>{fruit}</Radio>
                        </Row>
                    ))}
                </Radio.Group>
            </Row>
        </Space>
    );
};

export const Group: Story = {
    render: () => (
        <ThemeProvider>
            <RadioApplication isDisabled={false} />
        </ThemeProvider>
    ),
};

export const DisabledGroup: Story = {
    render: () => (
        <ThemeProvider>
            <RadioApplication isDisabled={true} />
        </ThemeProvider>
    ),
};
