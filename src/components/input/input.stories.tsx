import React from "react";
import {
    CopyOutlined,
    ExclamationCircleOutlined,
    MailOutlined,
    QuestionCircleOutlined,
} from "@ant-design/icons";
import styled from "@emotion/styled";
import type { Meta, StoryObj } from "@storybook/react";
import {
    Avatar,
    Button,
    ButtonProps,
    Col,
    Image,
    Row,
    Select,
    SelectProps,
    Space,
    Tag,
    Tooltip,
} from "antd";
import { ThemeProvider } from "@providers/themeProvider";
import { Input } from "./input";

const QuestionIcon = styled(QuestionCircleOutlined)`
    color: rgba(0, 0, 0, 0.45);
`;

const HelpTooltip = (
    <Tooltip title="Extra information">
        <QuestionIcon />
    </Tooltip>
);

const ExclaimationTooltip = (
    <Tooltip title="Extra information">
        <ExclamationCircleOutlined />
    </Tooltip>
);

const CountrySelect = ({ ...rest }: SelectProps) => (
    <Select defaultValue="IN" {...rest}>
        <Select.Option value="IN">IN</Select.Option>
        <Select.Option value="US">US</Select.Option>
    </Select>
);

const CurrencySelect = ({ ...rest }: SelectProps) => (
    <Select defaultValue="INR" {...rest}>
        <Select.Option value="INR">INR</Select.Option>
        <Select.Option value="USD">USD</Select.Option>
    </Select>
);

const CopyButton = ({ ...rest }: ButtonProps) => (
    <Button icon={<CopyOutlined />} {...rest}>
        Copy
    </Button>
);

const MasterCardImage = <Image src="/mastercard.png" preview={false} />;

const MailIcon = styled(MailOutlined)`
    color: inherit;
    margin-right: 4px;
`;

const StyledTag = styled(Tag)`
    display: inline-flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
`;

const StyledAvatar = styled(Avatar)`
    width: 16px;
    height: 16px;
`;

const UserChips = () => {
    const meta = [
        {
            url: "https://avatars.githubusercontent.com/u/5683582?s=24&v=4",
            name: "Olivia",
        },
        {
            url: "https://avatars.githubusercontent.com/u/26161041?s=24&v=4",
            name: "Phoenix",
        },
    ];
    return (
        <Space direction="horizontal" size={[0, "small"]}>
            {meta.map(({ url, name }) => (
                <StyledTag
                    key={name}
                    icon={<StyledAvatar src={url} />}
                    closable
                >
                    {name}
                </StyledTag>
            ))}
        </Space>
    );
};

const AddonsBefore = {
    none: undefined,
    protocol: "https://",
    country: <CountrySelect />,
};

const AddonsAfter = {
    none: undefined,
    currency: <CurrencySelect />,
    copyButton: CopyButton,
};

const prefixes = {
    none: undefined,
    symbol: "₹",
    icon: <MailIcon />,
    image: MasterCardImage,
    chips: <UserChips />,
};

const suffixes = {
    "none": undefined,
    "help tooltip": HelpTooltip,
    "exclamation tooltip": ExclaimationTooltip,
};

const meta: Meta<typeof Input> = {
    title: "Input",
    component: Input,
};

type Story = StoryObj<typeof Input>;

export default meta;

export const PlayGround: Story = {
    argTypes: {
        label: {
            control: {
                type: "text",
            },
        },
        helperText: {
            control: {
                type: "text",
            },
        },
        size: {
            control: {
                type: "radio",
            },
            options: ["small", "middle", "large"],
        },
        disabled: {
            control: {
                type: "boolean",
            },
        },
        status: {
            control: {
                type: "radio",
            },
            options: ["", "warning", "error"],
        },
        placeholder: {
            control: {
                type: "text",
            },
        },
        addonBefore: {
            options: Object.keys(AddonsBefore),
            mapping: AddonsBefore,
            control: {
                type: "select",
            },
        },
        prefix: {
            options: Object.keys(prefixes),
            mapping: prefixes,
            control: {
                type: "select",
            },
        },
        suffix: {
            options: Object.keys(suffixes),
            mapping: suffixes,
            control: {
                type: "select",
            },
        },
        addonAfter: {
            options: Object.keys(AddonsAfter),
            mapping: AddonsAfter,
            control: {
                type: "select",
            },
        },
    },
    args: {
        label: "Name",
        helperText: "Please provide your full name",
        size: "middle",
        disabled: false,
        status: "",
        placeholder: "Enter details",
        addonBefore: AddonsBefore.none,
        addonAfter: AddonsAfter.none,
    },
    render: (args) => (
        <ThemeProvider>
            <Row gutter={[16, 24]}>
                <Col span={6}>
                    <Input {...args} />
                </Col>
            </Row>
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
                        prefix={<MailIcon />}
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
                <Col span={6}>
                    <Input
                        label="Users"
                        placeholder="Add users"
                        suffix={HelpTooltip}
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Website"
                        placeholder="www.example.com"
                        suffix={HelpTooltip}
                        addonAfter={<CopyButton />}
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
                        value="John Doe"
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Email"
                        placeholder="john.doe@example.com"
                        value="john.doe@example.com"
                        prefix={<MailIcon />}
                        suffix={HelpTooltip}
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Phone number"
                        placeholder="+91 (987) 654-3210"
                        value="+91 (987) 654-3210"
                        addonBefore={<CountrySelect />}
                        suffix={HelpTooltip}
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Sale amount"
                        placeholder="Enter amount"
                        value="1,000"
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
                        value="www.example.com"
                        addonBefore="https://"
                        suffix={HelpTooltip}
                        helperText="This is a hint text to help user."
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
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Users"
                        placeholder="Add users"
                        value="Lana"
                        prefix={<UserChips />}
                        suffix={HelpTooltip}
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Website"
                        placeholder="www.example.com"
                        value="www.example.com"
                        suffix={HelpTooltip}
                        addonAfter={<CopyButton />}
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
                        prefix={<MailIcon />}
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
                <Col span={6}>
                    <Input
                        label="Users"
                        placeholder="Add users"
                        value=""
                        prefix={<UserChips />}
                        suffix={HelpTooltip}
                        helperText="This is a hint text to help user."
                        disabled
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Website"
                        placeholder="www.example.com"
                        value="www.example.com"
                        suffix={HelpTooltip}
                        addonAfter={<CopyButton disabled />}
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
                        prefix={<MailIcon />}
                        suffix={ExclaimationTooltip}
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Phone number"
                        placeholder="+91 (987) 654-3210"
                        addonBefore={<CountrySelect />}
                        suffix={ExclaimationTooltip}
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Sale amount"
                        placeholder="Enter amount"
                        prefix="₹"
                        suffix={ExclaimationTooltip}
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
                        suffix={ExclaimationTooltip}
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Card number"
                        placeholder="XXXX-XXXX-XXXX"
                        prefix={MasterCardImage}
                        suffix={ExclaimationTooltip}
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Users"
                        placeholder="Add users"
                        suffix={ExclaimationTooltip}
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Website"
                        placeholder="www.example.com"
                        suffix={ExclaimationTooltip}
                        addonAfter={<CopyButton />}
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
                        value="John Doe"
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Email"
                        placeholder="john.doe@example.com"
                        value="john.doe@example.com"
                        prefix={<MailIcon />}
                        suffix={ExclaimationTooltip}
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Phone number"
                        placeholder="+91 (987) 654-3210"
                        value="+91 (987) 654-3210"
                        addonBefore={<CountrySelect />}
                        suffix={ExclaimationTooltip}
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Sale amount"
                        placeholder="Enter amount"
                        value="1,000"
                        prefix="₹"
                        suffix={ExclaimationTooltip}
                        addonAfter={<CurrencySelect />}
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Website"
                        placeholder="www.example.com"
                        value="www.example.com"
                        addonBefore="https://"
                        suffix={ExclaimationTooltip}
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Card number"
                        placeholder="1234-5678-9000"
                        value="1234-5678-9000"
                        helperText="This is a hint text to help user."
                        status="error"
                        prefix={MasterCardImage}
                        suffix={ExclaimationTooltip}
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Users"
                        placeholder="Add users"
                        value="Lana"
                        prefix={<UserChips />}
                        suffix={ExclaimationTooltip}
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Website"
                        placeholder="www.example.com"
                        value="www.example.com"
                        suffix={ExclaimationTooltip}
                        addonAfter={<CopyButton />}
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
            </Row>
        </ThemeProvider>
    ),
};
