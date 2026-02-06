import React from "react";
import {
    MailOutlined,
    HelpCircleOutlined,
    InfoCircleOutlined,
} from "@phonepe/enigma-ui-icons";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Image } from "antd";
import { ThemeProvider } from "@providers/themeProvider";
import { ComponentStatus } from "@type/status";
import { Select, SelectProps } from "@components/select";
import { Col } from "@components/col";
import { Row } from "@components/row";
import { Tooltip } from "@components/tooltip";
import { Input } from "./input";

const HelpTooltip = (
    <Tooltip title="Extra information">
        <HelpCircleOutlined size="small" />
    </Tooltip>
);

const ExclamationTooltip = (
    <Tooltip title="Extra information">
        <InfoCircleOutlined size="small" />
    </Tooltip>
);

const CountrySelect = ({ ...rest }: SelectProps) => (
    <Select
        defaultValue="IN"
        menuItemSelectedIcon={null}
        style={{ width: "auto" }}
        {...rest}
    >
        <Select.Option value="IN">IN</Select.Option>
        <Select.Option value="US">US</Select.Option>
    </Select>
);

const CurrencySelect = ({ ...rest }: SelectProps) => (
    <Select
        defaultValue="INR"
        menuItemSelectedIcon={null}
        style={{ width: "auto" }}
        {...rest}
    >
        <Select.Option value="INR">INR</Select.Option>
        <Select.Option value="USD">USD</Select.Option>
    </Select>
);

const MasterCardImage = <Image src="/mastercard.png" preview={false} />;

const AddonsBefore = {
    none: undefined,
    protocol: "https://",
    country: <CountrySelect />,
};

const AddonsAfter = {
    none: undefined,
    currency: <CurrencySelect />,
    tooltip: ExclamationTooltip,
};

const meta: Meta<typeof Input> = {
    title: "Components/Input",
    component: Input,
};

type Story = StoryObj<typeof Input>;

export default meta;

export const PlayGround: Story = {
    argTypes: {
        addonBefore: {
            control: "radio",
            options: ["None", "Country code", "Protocol"],
            mapping: {
                "None": AddonsBefore.none,
                "Country code": AddonsBefore.country,
                "Protocol": AddonsBefore.protocol,
            },
        },
        addonAfter: {
            control: "radio",
            options: ["None", "Currency"],
            mapping: {
                None: AddonsBefore.none,
                Currency: AddonsAfter.currency,
            },
        },
    },
    args: {
        label: "Name",
        helperText: "Please provide your full name",
        size: "medium",
        disabled: false,
        status: ComponentStatus.DEFAULT,
        placeholder: "Enter details",
        addonBefore: AddonsBefore.none,
        addonAfter: AddonsAfter.none,
    },
    render: (args) => (
        <ThemeProvider>
            <Input {...args} />
        </ThemeProvider>
    ),
};

export const Default: Story = {
    render: () => (
        <ThemeProvider>
            <Row gutter={[16, 24]}>
                <Col span={6}>
                    <Input
                        label="Name"
                        placeholder="John Doe"
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Email"
                        placeholder="john.doe@example.com"
                        prefix={<MailOutlined size="small" />}
                        suffix={HelpTooltip}
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Phone number"
                        placeholder="+91 (987) 654-3210"
                        addonBefore={<CountrySelect />}
                        suffix={HelpTooltip}
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Sale amount"
                        placeholder="Enter amount"
                        addonAfter={<CurrencySelect />}
                        prefix="₹"
                        suffix={HelpTooltip}
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Website"
                        placeholder="www.example.com"
                        addonBefore="https://"
                        suffix={HelpTooltip}
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Card number"
                        placeholder="XXXX-XXXX-XXXX"
                        prefix={MasterCardImage}
                        suffix={HelpTooltip}
                        helperText="This is a hint text to help user."
                    />
                </Col>
            </Row>
        </ThemeProvider>
    ),
};

export const Filled: Story = {
    render: () => (
        <ThemeProvider>
            <Row gutter={[16, 24]}>
                <Col span={6}>
                    <Input
                        label="Name"
                        placeholder="John Doe"
                        defaultValue="John Doe"
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Email"
                        placeholder="john.doe@example.com"
                        defaultValue="john.doe@example.com"
                        prefix={<MailOutlined size="small" />}
                        suffix={HelpTooltip}
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Phone number"
                        placeholder="+91 (987) 654-3210"
                        defaultValue="+91 (987) 654-3210"
                        addonBefore={<CountrySelect />}
                        suffix={HelpTooltip}
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Sale amount"
                        placeholder="Enter amount"
                        defaultValue="1,000"
                        prefix="₹"
                        suffix={HelpTooltip}
                        addonAfter={<CurrencySelect />}
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Website"
                        placeholder="www.example.com"
                        defaultValue="www.example.com"
                        addonBefore="https://"
                        suffix={HelpTooltip}
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Card number"
                        placeholder="XXXX-XXXX-XXXX"
                        defaultValue="1234-5678-9000"
                        prefix={MasterCardImage}
                        suffix={HelpTooltip}
                        helperText="This is a hint text to help user."
                    />
                </Col>
            </Row>
        </ThemeProvider>
    ),
};

export const Required: Story = {
    render: () => (
        <ThemeProvider>
            <Row gutter={[16, 24]}>
                <Col span={6}>
                    <Input
                        required
                        label="Name"
                        placeholder="John Doe"
                        defaultValue="John Doe"
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        required
                        label="Email"
                        placeholder="john.doe@example.com"
                        defaultValue="john.doe@example.com"
                        prefix={<MailOutlined size="small" />}
                        suffix={HelpTooltip}
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        required
                        label="Phone number"
                        placeholder="+91 (987) 654-3210"
                        defaultValue="+91 (987) 654-3210"
                        addonBefore={<CountrySelect />}
                        suffix={HelpTooltip}
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        required
                        label="Sale amount"
                        placeholder="Enter amount"
                        defaultValue="1,000"
                        prefix="₹"
                        suffix={HelpTooltip}
                        addonAfter={<CurrencySelect />}
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        required
                        label="Website"
                        placeholder="www.example.com"
                        defaultValue="www.example.com"
                        addonBefore="https://"
                        suffix={HelpTooltip}
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        required
                        label="Card number"
                        placeholder="XXXX-XXXX-XXXX"
                        defaultValue="1234-5678-9000"
                        prefix={MasterCardImage}
                        suffix={HelpTooltip}
                        helperText="This is a hint text to help user."
                    />
                </Col>
            </Row>
        </ThemeProvider>
    ),
};

export const Disabled: Story = {
    render: () => (
        <ThemeProvider>
            <Row gutter={[16, 24]}>
                <Col span={6}>
                    <Input
                        label="Name"
                        placeholder="John Doe"
                        value="John Doe"
                        helperText="This is a hint text to help user."
                        disabled
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Email"
                        placeholder="john.doe@example.com"
                        value="john.doe@example.com"
                        prefix={<MailOutlined size="small" />}
                        suffix={HelpTooltip}
                        helperText="This is a hint text to help user."
                        disabled
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Phone number"
                        placeholder="+91 (987) 654-3210"
                        value="+91 (987) 654-3210"
                        addonBefore={<CountrySelect disabled />}
                        suffix={HelpTooltip}
                        helperText="This is a hint text to help user."
                        disabled
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Sale amount"
                        placeholder="Enter amount"
                        value="1,000"
                        prefix="₹"
                        suffix={HelpTooltip}
                        addonAfter={<CurrencySelect disabled />}
                        helperText="This is a hint text to help user."
                        disabled
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Website"
                        placeholder="www.example.com"
                        value="www.example.com"
                        addonBefore="https://"
                        suffix={HelpTooltip}
                        helperText="This is a hint text to help user."
                        disabled
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Card number"
                        placeholder="XXXX-XXXX-XXXX"
                        value="1234-5678-9000"
                        prefix={MasterCardImage}
                        suffix={HelpTooltip}
                        helperText="This is a hint text to help user."
                        disabled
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
                <Col span={6}>
                    <Input
                        label="Name"
                        placeholder="John Doe"
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Email"
                        placeholder="john.doe@example.com"
                        prefix={<MailOutlined size="small" />}
                        suffix={ExclamationTooltip}
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Phone number"
                        placeholder="+91 (987) 654-3210"
                        addonBefore={<CountrySelect />}
                        suffix={ExclamationTooltip}
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Sale amount"
                        placeholder="Enter amount"
                        prefix="₹"
                        suffix={ExclamationTooltip}
                        addonAfter={<CurrencySelect />}
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Website"
                        placeholder="www.example.com"
                        addonBefore="https://"
                        suffix={ExclamationTooltip}
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Card number"
                        placeholder="XXXX-XXXX-XXXX"
                        prefix={MasterCardImage}
                        suffix={ExclamationTooltip}
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
            </Row>
        </ThemeProvider>
    ),
};

export const ErrorFilled: Story = {
    render: () => (
        <ThemeProvider>
            <Row gutter={[16, 24]}>
                <Col span={6}>
                    <Input
                        label="Name"
                        placeholder="John Doe"
                        defaultValue="John Doe"
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Email"
                        placeholder="john.doe@example.com"
                        defaultValue="john.doe@example.com"
                        prefix={<MailOutlined size="small" />}
                        suffix={ExclamationTooltip}
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Phone number"
                        placeholder="+91 (987) 654-3210"
                        defaultValue="+91 (987) 654-3210"
                        addonBefore={<CountrySelect />}
                        suffix={ExclamationTooltip}
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Sale amount"
                        placeholder="Enter amount"
                        defaultValue="1,000"
                        prefix="₹"
                        suffix={ExclamationTooltip}
                        addonAfter={<CurrencySelect />}
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Website"
                        placeholder="www.example.com"
                        defaultValue="www.example.com"
                        addonBefore="https://"
                        suffix={ExclamationTooltip}
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Card number"
                        placeholder="1234-5678-9000"
                        defaultValue="1234-5678-9000"
                        helperText="This is a hint text to help user."
                        status="error"
                        prefix={MasterCardImage}
                        suffix={ExclamationTooltip}
                    />
                </Col>
            </Row>
        </ThemeProvider>
    ),
};
