import React from "react";
import { SettingsOutlined } from "@phonepe/enigma-ui-icons";
import type { Meta, StoryObj } from "@storybook/react";
import { ThemeProvider } from "@providers/themeProvider";
import { Col } from "@components/col";
import { Row } from "@components/row";
import { Select } from "@components/select";
import { InputNumber } from "./inputNumber";

const { Option } = Select;

const currencyFormatRegex = /\B(?=(\d{3})+(?!\d))/g;

const SelectBefore = (
    <Select defaultValue="add" style={{ width: 60 }}>
        <Option value="add">+</Option>
        <Option value="minus">-</Option>
    </Select>
);

const SelectAfter = (
    <Select defaultValue="USD" style={{ width: 60 }}>
        <Option value="USD">$</Option>
        <Option value="EUR">€</Option>
        <Option value="GBP">£</Option>
        <Option value="CNY">¥</Option>
    </Select>
);

const meta: Meta<typeof InputNumber> = {
    title: "InputNumber",
    component: InputNumber,
};

type Story = StoryObj<typeof InputNumber>;

export default meta;

export const PlayGround: Story = {
    args: {
        label: "Age",
        helperText: "Please fill your age",
        size: "medium",
        disabled: false,
        status: "",
        placeholder: "Enter age",
        defaultValue: 100,
    },
    render: (args) => (
        <ThemeProvider>
            <InputNumber {...args} />
        </ThemeProvider>
    ),
};

export const PrePost: Story = {
    render: () => (
        <ThemeProvider>
            <Row gutter={[16, 24]}>
                <Col span={12}>
                    <InputNumber prefix="￥" />
                </Col>
                <Col span={12}>
                    <InputNumber
                        addonBefore="+"
                        addonAfter="$"
                        defaultValue={100}
                    />
                </Col>
                <Col span={12}>
                    <InputNumber
                        addonBefore={SelectBefore}
                        addonAfter={SelectAfter}
                        defaultValue={100}
                    />
                </Col>
                <Col span={12}>
                    <InputNumber
                        addonAfter={<SettingsOutlined size="small" />}
                        defaultValue={100}
                    />
                </Col>
            </Row>
        </ThemeProvider>
    ),
};

export const Formatter: Story = {
    render: () => (
        <ThemeProvider>
            <Row gutter={[16, 24]}>
                <Col span={12}>
                    <InputNumber
                        defaultValue={1000}
                        formatter={(value) =>
                            `$ ${value}`.replace(currencyFormatRegex, ",")
                        }
                        parser={(value) => value!.replace(/\$\s?|(,*)/g, "")}
                    />
                </Col>
                <Col span={12}>
                    <InputNumber
                        defaultValue={100}
                        min={0}
                        max={100}
                        formatter={(value) => `${value}%`}
                        parser={(value) => value!.replace("%", "")}
                    />
                </Col>
            </Row>
        </ThemeProvider>
    ),
};

export const Required: Story = {
    render: () => (
        <ThemeProvider>
            <InputNumber
                required
                label="Amount"
                addonBefore={SelectBefore}
                addonAfter={SelectAfter}
                defaultValue={100}
            />
        </ThemeProvider>
    ),
};

export const Disabled: Story = {
    render: () => (
        <ThemeProvider>
            <Row gutter={[16, 24]}>
                <Col span={8}>
                    <InputNumber disabled defaultValue={100} />
                </Col>
                <Col span={8}>
                    <InputNumber
                        disabled
                        addonBefore="+"
                        addonAfter="$"
                        defaultValue={100}
                    />
                </Col>
                <Col span={8}>
                    <InputNumber
                        disabled
                        defaultValue={100}
                        min={0}
                        max={100}
                        formatter={(value) => `${value}%`}
                        parser={(value) => value!.replace("%", "")}
                    />
                </Col>
            </Row>
        </ThemeProvider>
    ),
};

export const Error: Story = {
    render: () => (
        <ThemeProvider>
            <Row gutter={[16, 24]}>
                <Col span={8}>
                    <InputNumber
                        defaultValue={100}
                        status="error"
                        label="Age"
                        helperText="Please input your age"
                    />
                </Col>
                <Col span={8}>
                    <InputNumber
                        defaultValue={100}
                        status="error"
                        label="Amount (in USD)"
                        helperText="Please enter correct Amount"
                        addonBefore="$"
                    />
                </Col>
            </Row>
        </ThemeProvider>
    ),
};
