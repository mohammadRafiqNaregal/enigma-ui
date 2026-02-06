import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import styled from "@emotion/styled";
import { ThemeProvider } from "@providers/themeProvider";
import { Col } from "@components/col";
import { Select } from "@components/select";
import Typography from "@components/typography/typography";
import { InputNumber } from "./inputNumber";

const { Option } = Select;

const currencyFormatRegex = /\B(?=(\d{3})+(?!\d))/g;

const SelectAfter = (
    <Select defaultValue="USD" style={{ width: 60 }}>
        <Option value="USD">$</Option>
        <Option value="EUR">€</Option>
        <Option value="GBP">£</Option>
        <Option value="CNY">¥</Option>
    </Select>
);

const meta: Meta<typeof InputNumber> = {
    title: "Components/InputNumber",
    component: InputNumber,
};

const StyledDiv = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`;

const StyledCol = styled(Col)`
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    gap: 20px;
`;

type Story = StoryObj<typeof InputNumber>;

export default meta;

export const PlayGround: Story = {
    args: {
        label: "Age",
        helperText: "Please fill your age",
        size: "medium",
        disabled: false,
        status: "default",
        placeholder: "Enter age",
        defaultValue: 100,
    },
    render: (args) => (
        <ThemeProvider>
            <InputNumber {...args} />
        </ThemeProvider>
    ),
};

export const Variants: Story = {
    render: () => (
        <ThemeProvider>
            <div style={{ display: "flex", gap: "10%" }}>
                <StyledCol span={8}>
                    <StyledDiv>
                        <Typography.Title level={5}>
                            With Prefix
                        </Typography.Title>
                        <InputNumber prefix="￥" />
                    </StyledDiv>
                    <StyledDiv>
                        <Typography.Title level={5}>
                            With Add On Object After Input Bar
                        </Typography.Title>
                        <InputNumber addonAfter="$" defaultValue={100} />
                    </StyledDiv>
                    <StyledDiv>
                        <Typography.Title level={5}>
                            Add On Object having Select Menu
                        </Typography.Title>
                        <InputNumber
                            addonAfter={SelectAfter}
                            defaultValue={100}
                        />
                    </StyledDiv>
                </StyledCol>
                <StyledCol span={8}>
                    <StyledDiv>
                        <Typography.Title level={5}>
                            Required Variant
                        </Typography.Title>
                        <InputNumber
                            required
                            label="Amount"
                            addonAfter={SelectAfter}
                            defaultValue={100}
                        />
                    </StyledDiv>
                    <StyledDiv>
                        <Typography.Title level={5}>
                            Disabled Variant
                        </Typography.Title>
                        <InputNumber
                            disabled
                            addonAfter="$"
                            defaultValue={100}
                        />
                    </StyledDiv>
                    <StyledDiv>
                        <Typography.Title level={5}>
                            Error Variant
                        </Typography.Title>
                        <InputNumber
                            defaultValue={100}
                            status="error"
                            label="Amount (in USD)"
                            helperText="Please enter correct Amount"
                            addonBefore="$"
                        />
                    </StyledDiv>
                </StyledCol>
            </div>
        </ThemeProvider>
    ),
};

export const Formatter: Story = {
    render: () => (
        <ThemeProvider>
            <StyledCol span={8}>
                <StyledDiv>
                    <Typography.Title level={5}>
                        Comma Separated Value
                    </Typography.Title>
                    <InputNumber
                        defaultValue={1000}
                        formatter={(value) =>
                            `$ ${value}`.replace(currencyFormatRegex, ",")
                        }
                        parser={(value) => value!.replace(/\$\s?|(,*)/g, "")}
                    />
                </StyledDiv>
                <StyledDiv>
                    <Typography.Title level={5}>
                        Percentage variant
                    </Typography.Title>
                    <InputNumber
                        defaultValue={100}
                        min={0}
                        max={100}
                        formatter={(value) => `${value}%`}
                        parser={(value) => value!.replace("%", "")}
                    />
                </StyledDiv>
            </StyledCol>
        </ThemeProvider>
    ),
};
