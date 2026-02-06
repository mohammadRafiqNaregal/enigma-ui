import React, { useMemo, useState } from "react";
import styled from "@emotion/styled";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Col, Divider, Row, Space, theme } from "antd";
import { useArgs } from "storybook/preview-api";
import { ThemeProvider } from "@providers/themeProvider";
import { Text } from "@components/typography";
import { Checkbox } from "./checkbox";
import { CheckboxValueType } from "./checkbox.types";

const meta: Meta<typeof Checkbox> = {
    title: "Components/Checkbox",
    component: Checkbox,
};

export default meta;

type Story = StoryObj<typeof Checkbox>;

const PlaygroundCheckbox = ({ ...args }) => {
    const { checked, updateArgs } = args;
    let { indeterminate } = args;
    if (checked && indeterminate) indeterminate = false;

    return (
        <Checkbox
            {...args}
            checked={checked}
            indeterminate={indeterminate}
            onClick={() => updateArgs({ checked: !checked })}
        />
    );
};

export const PlayGround: Story = {
    argTypes: {
        indeterminate: {
            control: {
                type: "boolean",
            },
        },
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
        indeterminate: false,
        checked: false,
        disabled: false,
    },
    render: (defaultArgs) => {
        const [args, updateArgs] = useArgs<typeof defaultArgs>();
        return (
            <ThemeProvider>
                <PlaygroundCheckbox updateArgs={updateArgs} {...args} />
            </ThemeProvider>
        );
    },
};

const GridColumnSize = 6;
const GridLabelColumnSize = 10;

const ComplexLabel = ({ size }) => {
    const { token } = theme.useToken();
    const leftMargin = size === "medium" ? token.marginXS : token.marginSM;
    const Wrapper = styled.div`
        display: flex;
        flex-direction: column;
        margin-left: ${leftMargin}px;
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

const StyledRow = styled(Row)`
    flex-flow: nowrap;
`;

ComplexLabel.propTypes = {
    size: "medium",
};

export const Default: Story = {
    render: () => (
        <ThemeProvider>
            <div style={{ display: "flex" }}>
                <Space
                    direction="vertical"
                    size="small"
                    style={{ display: "flex", width: "50%" }}
                >
                    <StyledRow>
                        <Col span={GridColumnSize}>Enabled</Col>
                        <Col span={GridColumnSize}>
                            <Checkbox checked={false} />
                        </Col>
                    </StyledRow>
                    <StyledRow>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridColumnSize}>
                            <Checkbox checked={false} disabled />
                        </Col>
                    </StyledRow>
                    <Divider orientation="left">Simple Label</Divider>
                    <StyledRow>
                        <Col span={GridColumnSize}>Enabled</Col>
                        <Col span={GridColumnSize + 4}>
                            <Checkbox checked={false}>
                                opt in for updates
                            </Checkbox>
                        </Col>
                    </StyledRow>
                    <StyledRow>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridColumnSize + 4}>
                            <Checkbox checked={false} disabled>
                                uncheck me if you can
                            </Checkbox>
                        </Col>
                    </StyledRow>
                    <Divider orientation="left">Complex Label</Divider>
                    <Row>
                        <Col span={GridColumnSize}>Enabled</Col>
                        <Col span={GridLabelColumnSize}>
                            <StyledRow align="top">
                                <Checkbox checked={false} />
                                <ComplexLabel />
                            </StyledRow>
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridLabelColumnSize}>
                            <StyledRow align="top">
                                <Checkbox checked={false} disabled />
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
                            <Checkbox checked={false} size="large" />
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridColumnSize}>
                            <Checkbox checked={false} disabled size="large" />
                        </Col>
                    </Row>
                    <Divider orientation="left">
                        Simple Label (With Large Checkbox)
                    </Divider>
                    <Row>
                        <Col span={GridColumnSize}>Enabled</Col>
                        <Col span={GridColumnSize + 4}>
                            <Checkbox checked={false} size="large">
                                opt in for updates
                            </Checkbox>
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridColumnSize + 4}>
                            <Checkbox checked={false} disabled size="large">
                                uncheck me if you can
                            </Checkbox>
                        </Col>
                    </Row>
                    <Divider orientation="left">
                        Complex Label (With Large Checkbox)
                    </Divider>
                    <Row>
                        <Col span={GridColumnSize}>Enabled</Col>
                        <Col span={GridLabelColumnSize}>
                            <StyledRow align="top">
                                <Checkbox checked={false} size="large" />
                                <ComplexLabel size="large" />
                            </StyledRow>
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridLabelColumnSize}>
                            <StyledRow align="top">
                                <Checkbox
                                    checked={false}
                                    size="large"
                                    disabled
                                />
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
                            <Checkbox checked />
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridColumnSize}>
                            <Checkbox disabled checked />
                        </Col>
                    </Row>
                    <Divider orientation="left">Simple Label</Divider>
                    <Row>
                        <Col span={GridColumnSize}>Enabled</Col>
                        <Col span={GridColumnSize + 4}>
                            <Checkbox checked>opt in for updates</Checkbox>
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridColumnSize + 4}>
                            <Checkbox disabled checked>
                                uncheck me if you can
                            </Checkbox>
                        </Col>
                    </Row>
                    <Divider orientation="left">Complex Label</Divider>
                    <Row>
                        <Col span={GridColumnSize}>Enabled</Col>
                        <Col span={GridLabelColumnSize}>
                            <StyledRow align="top">
                                <Checkbox checked />
                                <ComplexLabel />
                            </StyledRow>
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridLabelColumnSize}>
                            <StyledRow align="top">
                                <Checkbox disabled checked />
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
                            <Checkbox checked size="large" />
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridColumnSize}>
                            <Checkbox checked disabled size="large" />
                        </Col>
                    </Row>
                    <Divider orientation="left">
                        Simple Label (With Large Checkbox)
                    </Divider>
                    <Row>
                        <Col span={GridColumnSize}>Enabled</Col>
                        <Col span={GridColumnSize + 4}>
                            <Checkbox checked size="large">
                                opt in for updates
                            </Checkbox>
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridColumnSize + 4}>
                            <Checkbox checked disabled size="large">
                                uncheck me if you can
                            </Checkbox>
                        </Col>
                    </Row>
                    <Divider orientation="left">
                        Complex Label (With Large Checkbox)
                    </Divider>
                    <Row>
                        <Col span={GridColumnSize}>Enabled</Col>
                        <Col span={GridLabelColumnSize}>
                            <StyledRow align="top">
                                <Checkbox checked size="large" />
                                <ComplexLabel size="large" />
                            </StyledRow>
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridLabelColumnSize}>
                            <StyledRow align="top">
                                <Checkbox checked size="large" disabled />
                                <ComplexLabel size="large" />
                            </StyledRow>
                        </Col>
                    </Row>
                </Space>
            </div>
        </ThemeProvider>
    ),
};

export const Indeterminate: Story = {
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
                            <Checkbox indeterminate />
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridColumnSize}>
                            <Checkbox disabled indeterminate />
                        </Col>
                    </Row>
                    <Divider orientation="left">Simple Label</Divider>
                    <Row>
                        <Col span={GridColumnSize}>Enabled</Col>
                        <Col span={GridColumnSize + 4}>
                            <Checkbox indeterminate>
                                opt in for updates
                            </Checkbox>
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridColumnSize + 4}>
                            <Checkbox disabled indeterminate>
                                uncheck me if you can
                            </Checkbox>
                        </Col>
                    </Row>
                    <Divider orientation="left">Complex Label</Divider>
                    <Row>
                        <Col span={GridColumnSize}>Enabled</Col>
                        <Col span={GridLabelColumnSize}>
                            <StyledRow align="top">
                                <Checkbox indeterminate />
                                <ComplexLabel />
                            </StyledRow>
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridLabelColumnSize}>
                            <StyledRow align="top">
                                <Checkbox disabled indeterminate />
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
                            <Checkbox indeterminate size="large" />
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridColumnSize}>
                            <Checkbox indeterminate disabled size="large" />
                        </Col>
                    </Row>
                    <Divider orientation="left">
                        Simple Label (With Large Checkbox)
                    </Divider>
                    <Row>
                        <Col span={GridColumnSize}>Enabled</Col>
                        <Col span={GridColumnSize + 4}>
                            <Checkbox indeterminate size="large">
                                opt in for updates
                            </Checkbox>
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridColumnSize + 4}>
                            <Checkbox indeterminate disabled size="large">
                                uncheck me if you can
                            </Checkbox>
                        </Col>
                    </Row>
                    <Divider orientation="left">
                        Complex Label (With Large Checkbox)
                    </Divider>
                    <Row>
                        <Col span={GridColumnSize}>Enabled</Col>
                        <Col span={GridLabelColumnSize}>
                            <StyledRow align="top">
                                <Checkbox indeterminate size="large" />
                                <ComplexLabel size="large" />
                            </StyledRow>
                        </Col>
                    </Row>
                    <Row>
                        <Col span={GridColumnSize}>Disabled</Col>
                        <Col span={GridLabelColumnSize}>
                            <StyledRow align="top">
                                <Checkbox indeterminate size="large" disabled />
                                <ComplexLabel size="large" />
                            </StyledRow>
                        </Col>
                    </Row>
                </Space>
            </div>
        </ThemeProvider>
    ),
};

const CheckboxApplication = () => {
    const options = useMemo(() => ["Apple", "Banana", "Cherry"], []);
    const [checkedList, updateCheckedList] = useState<CheckboxValueType[]>([]);

    const indeterminate =
        checkedList.length > 0 && checkedList.length < options.length;
    const allChecked = checkedList.length === options.length;

    const onCheckAll = (e) =>
        updateCheckedList(e.target.checked ? [...options] : []);

    return (
        <Space.Compact direction="vertical" size="middle">
            <Checkbox
                indeterminate={indeterminate}
                onChange={onCheckAll}
                checked={allChecked}
            >
                All fruits
            </Checkbox>
            <Checkbox.Group value={checkedList} onChange={updateCheckedList}>
                <Col offset={6}>
                    {options.map((fruit) => (
                        <Row key={fruit}>
                            <Checkbox checked value={fruit}>
                                {fruit}
                            </Checkbox>
                        </Row>
                    ))}
                </Col>
            </Checkbox.Group>
        </Space.Compact>
    );
};

export const Group: Story = {
    render: () => (
        <ThemeProvider>
            <CheckboxApplication />
        </ThemeProvider>
    ),
};
