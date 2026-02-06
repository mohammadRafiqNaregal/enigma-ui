import React, { useState, useMemo } from "react";
import styled from "@emotion/styled";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Col, Divider, Row, Space, theme } from "antd";
import { useArgs } from "storybook/preview-api";
import { ThemeProvider } from "@providers/themeProvider";
import { Text } from "@components/typography";
import { Radio } from "./radio";

const meta: Meta<typeof Radio> = {
    title: "Components/Radio",
    component: Radio,
};

export default meta;

type Story = StoryObj<typeof Radio>;

const PlaygroundRadio = ({ ...args }) => {
    const { checked, updateArgs } = args;

    return (
        <Radio
            {...args}
            checked={checked}
            onClick={() => updateArgs({ checked: !checked })}
        />
    );
};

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
    render: (defaultArgs) => {
        const [args, updateArgs] = useArgs<typeof defaultArgs>();
        return (
            <ThemeProvider>
                <PlaygroundRadio {...args} updateArgs={updateArgs} />
            </ThemeProvider>
        );
    },
};

const GridColumnSize = 5;
const GridLabelColumnSize = 11;

const ComplexLabel = ({ size }) => {
    const { token } = theme.useToken();
    const Wrapper = styled.div`
        display: flex;
        flex-direction: column;
        margin-left: 4px;
    `;
    const fontSize = size === "medium" ? token.fontSize : token.fontSizeLG;
    return (
        <Wrapper>
            <Text strong style={{ fontSize: fontSize }}>
                Remember me
            </Text>
            <Text type="secondary" style={{ fontSize: fontSize }}>
                Save my login details for next time.
            </Text>
        </Wrapper>
    );
};

ComplexLabel.propTypes = {
    size: "medium",
};

const StyledRow = styled(Row)`
    flex-flow: nowrap;
`;

export const Default: Story = {
    render: () => (
        <ThemeProvider>
            <div style={{ display: "flex" }}>
                <Space
                    direction="vertical"
                    size="small"
                    style={{ display: "flex", width: "50%" }}
                >
                    <Row>
                        <Col span={GridColumnSize}>Enabled</Col>
                        <Col span={GridColumnSize}>
                            <Radio checked={false} />
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridColumnSize}>
                            <Radio checked={false} disabled />
                        </Col>
                    </Row>
                    <Divider orientation="left">Simple Label</Divider>
                    <Row>
                        <Col span={GridColumnSize}>Enabled</Col>
                        <Col span={GridColumnSize + 4}>
                            <Radio checked={false}>opt in for updates</Radio>
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridColumnSize + 4}>
                            <Radio checked={false} disabled>
                                uncheck me if you can
                            </Radio>
                        </Col>
                    </Row>
                    <Divider orientation="left">Complex Label</Divider>
                    <Row>
                        <Col span={GridColumnSize}>Enabled</Col>
                        <Col span={GridLabelColumnSize}>
                            <StyledRow align="top">
                                <Radio checked={false} />
                                <ComplexLabel />
                            </StyledRow>
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridLabelColumnSize}>
                            <StyledRow align="top">
                                <Radio checked={false} disabled />
                                <ComplexLabel />
                            </StyledRow>
                        </Col>
                    </Row>
                </Space>
                <Space
                    direction="vertical"
                    size="small"
                    style={{ display: "flex", width: "50%" }}
                >
                    <Row>
                        <Col span={GridColumnSize}>Enabled</Col>
                        <Col span={GridColumnSize}>
                            <Radio checked={false} size="large" />
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridColumnSize}>
                            <Radio checked={false} disabled size="large" />
                        </Col>
                    </Row>
                    <Divider orientation="left">
                        Simple Label (With Large Radio)
                    </Divider>
                    <Row>
                        <Col span={GridColumnSize}>Enabled</Col>
                        <Col span={GridColumnSize + 4}>
                            <Radio checked={false} size="large">
                                opt in for updates
                            </Radio>
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridColumnSize + 4}>
                            <Radio checked={false} disabled size="large">
                                uncheck me if you can
                            </Radio>
                        </Col>
                    </Row>
                    <Divider orientation="left">
                        Complex Label (With Large Radio)
                    </Divider>
                    <Row>
                        <Col span={GridColumnSize}>Enabled</Col>
                        <Col span={GridLabelColumnSize}>
                            <StyledRow align="top">
                                <Radio checked={false} size="large" />
                                <ComplexLabel size="large" />
                            </StyledRow>
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridLabelColumnSize}>
                            <StyledRow align="top">
                                <Radio checked={false} size="large" disabled />
                                <ComplexLabel size="large" />
                            </StyledRow>
                        </Col>
                    </Row>
                </Space>
            </div>
        </ThemeProvider>
    ),
};

export const Checked: Story = {
    render: () => (
        <ThemeProvider>
            <div style={{ display: "flex" }}>
                <Space
                    direction="vertical"
                    size="small"
                    style={{ display: "flex", width: "50%" }}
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
                            <Radio>opt in for updates</Radio>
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
                        <Col span={GridLabelColumnSize}>
                            <StyledRow align="top">
                                <Radio checked />
                                <ComplexLabel />
                            </StyledRow>
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridLabelColumnSize}>
                            <StyledRow align="top">
                                <Radio checked disabled />
                                <ComplexLabel />
                            </StyledRow>
                        </Col>
                    </Row>
                </Space>
                <Space
                    direction="vertical"
                    size="small"
                    style={{ display: "flex", width: "50%" }}
                >
                    <Row>
                        <Col span={GridColumnSize}>Enabled</Col>
                        <Col span={GridColumnSize}>
                            <Radio checked size="large" />
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridColumnSize}>
                            <Radio checked disabled size="large" />
                        </Col>
                    </Row>
                    <Divider orientation="left">
                        Simple Label (With Large Radio)
                    </Divider>
                    <Row>
                        <Col span={GridColumnSize}>Enabled</Col>
                        <Col span={GridColumnSize + 4}>
                            <Radio checked size="large">
                                opt in for updates
                            </Radio>
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridColumnSize + 4}>
                            <Radio checked disabled size="large">
                                uncheck me if you can
                            </Radio>
                        </Col>
                    </Row>
                    <Divider orientation="left">
                        Complex Label (With Large Radio)
                    </Divider>
                    <Row>
                        <Col span={GridColumnSize}>Enabled</Col>
                        <Col span={GridLabelColumnSize}>
                            <StyledRow align="top">
                                <Radio checked size="large" />
                                <ComplexLabel size="large" />
                            </StyledRow>
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridLabelColumnSize}>
                            <StyledRow align="top">
                                <Radio checked size="large" disabled />
                                <ComplexLabel size="large" />
                            </StyledRow>
                        </Col>
                    </Row>
                </Space>
            </div>
        </ThemeProvider>
    ),
};

const RadioApplication = ({ isDisabled }: { isDisabled: boolean }) => {
    const options = useMemo(() => ["Apple", "Banana", "Cherry"], []);
    const [value1, setValue1] = useState<string>();
    const [value2, setValue2] = useState<string>();
    const [value3, setValue3] = useState<string>();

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
