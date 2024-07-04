import React, { useMemo, useState } from "react";
import styled from "@emotion/styled";
import type { Meta, StoryObj } from "@storybook/react";
import { Col, Divider, Row, Space } from "antd";
import { Text } from "@components/typography";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { ThemeProvider } from "@providers/themeProvider";
import { Checkbox } from "./checkbox";
import { CheckboxValueType } from "./checkbox.types";

const meta: Meta<typeof Checkbox> = {
    title: "Checkbox",
    component: Checkbox,
};

export default meta;

type Story = StoryObj<typeof Checkbox>;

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
    render: (args) => (
        <ThemeProvider>
            <Checkbox {...args} />
        </ThemeProvider>
    ),
};

const GridColumnSize = 2;

const ComplexLabel = () => {
    const token = useEnigmaToken();

    const Wrapper = styled.div`
        display: flex;
        flex-direction: column;
        margin-left: ${token.marginXS}px;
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
                        <Checkbox />
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize}>
                        <Checkbox disabled />
                    </Col>
                </Row>
                <Divider orientation="left">Simple Label</Divider>
                <Row>
                    <Col span={GridColumnSize}>Enabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Checkbox>opt in for updates</Checkbox>
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Checkbox disabled>uncheck me if you can</Checkbox>
                    </Col>
                </Row>
                <Divider orientation="left">Complex Label</Divider>
                <Row>
                    <Col span={GridColumnSize}>Enabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Row align="top">
                            <Checkbox />
                            <ComplexLabel />
                        </Row>
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Row align="top">
                            <Checkbox disabled />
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
                        <Checkbox checked />
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize}>
                        <Checkbox checked disabled />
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
                        <Checkbox checked disabled>
                            uncheck me if you can
                        </Checkbox>
                    </Col>
                </Row>
                <Divider orientation="left">Complex Label</Divider>
                <Row>
                    <Col span={GridColumnSize}>Enabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Row align="top">
                            <Checkbox checked />
                            <ComplexLabel />
                        </Row>
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Row align="top">
                            <Checkbox checked disabled />
                            <ComplexLabel />
                        </Row>
                    </Col>
                </Row>
            </Space>
        </ThemeProvider>
    ),
};

export const Indeterminate: Story = {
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
                        <Checkbox indeterminate />
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize}>
                        <Checkbox indeterminate disabled />
                    </Col>
                </Row>
                <Divider orientation="left">Simple Label</Divider>
                <Row>
                    <Col span={GridColumnSize}>Enabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Checkbox indeterminate>opt in for updates</Checkbox>
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Checkbox indeterminate disabled>
                            uncheck me if you can
                        </Checkbox>
                    </Col>
                </Row>
                <Divider orientation="left">Complex Label</Divider>
                <Row>
                    <Col span={GridColumnSize}>Enabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Row align="top">
                            <Checkbox indeterminate />
                            <ComplexLabel />
                        </Row>
                    </Col>
                </Row>
                <Row>
                    <Col span={GridColumnSize}>Disabled</Col>
                    <Col span={GridColumnSize + 4}>
                        <Row align="top">
                            <Checkbox indeterminate disabled />
                            <ComplexLabel />
                        </Row>
                    </Col>
                </Row>
            </Space>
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
                            <Checkbox value={fruit}>{fruit}</Checkbox>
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
