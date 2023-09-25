import React from "react";
import {
    CopyOutlined,
    ExclamationCircleOutlined,
    MailOutlined,
    QuestionCircleOutlined,
} from "@ant-design/icons";
import type { Meta, StoryObj } from "@storybook/react";
import {
    Avatar,
    Button,
    Col,
    Image,
    Row,
    Select,
    Space,
    Tag,
    Tooltip,
} from "antd";
import { ThemeProvider } from "@providers/themeProvider";
import { Input } from "./input";

const meta: Meta<typeof Input> = {
    title: "Input",
    component: Input,
};

export default meta;

type Story = StoryObj<typeof Input>;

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
                <Tag
                    key={name}
                    style={{
                        display: "inline-flex",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                    icon={
                        <Avatar src={url} style={{ width: 16, height: 16 }} />
                    }
                    closable
                >
                    {name}
                </Tag>
            ))}
        </Space>
    );
};

const AddonsBefore = {
    none: undefined,
    protocol: "https://",
    country: (
        <Select defaultValue="IN" key={1}>
            <Select.Option value="IN">IN</Select.Option>
            <Select.Option value="US">US</Select.Option>
        </Select>
    ),
};

const AddonsAfter = {
    none: undefined,
    currency: (
        <Select defaultValue="INR">
            <Select.Option value="INR">INR</Select.Option>
            <Select.Option value="USD">USD</Select.Option>
        </Select>
    ),
    copyButton: <Button icon={<CopyOutlined />}>Copy</Button>,
};

const prefixes = {
    none: undefined,
    symbol: "₹",
    icon: <MailOutlined style={{ color: "inherit" }} />,
    image: <Image src="/mastercard.png" preview={false} />,
    chips: <UserChips />,
};

const suffixes = {
    "none": undefined,
    "help tooltip": (
        <Tooltip title="Extra information">
            <QuestionCircleOutlined style={{ color: "rgba(0,0,0,.45)" }} />
        </Tooltip>
    ),
    "exclamation tooltip": (
        <Tooltip title="Extra information">
            <ExclamationCircleOutlined />
        </Tooltip>
    ),
};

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
                        prefix={<MailOutlined style={{ color: "inherit" }} />}
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Phone number"
                        placeholder="+91 (987) 654-3210"
                        addonBefore={
                            <Select defaultValue="IN">
                                <Select.Option value="IN">IN</Select.Option>
                                <Select.Option value="US">US</Select.Option>
                            </Select>
                        }
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Sale amount"
                        placeholder="Enter amount"
                        addonAfter={
                            <Select defaultValue="INR">
                                <Select.Option value="INR">INR</Select.Option>
                                <Select.Option value="USD">USD</Select.Option>
                            </Select>
                        }
                        prefix="₹"
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Website"
                        placeholder="www.example.com"
                        addonBefore="https://"
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Card number"
                        placeholder="XXXX-XXXX-XXXX"
                        prefix={<Image src="/mastercard.png" preview={false} />}
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Users"
                        placeholder="Add users"
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Website"
                        placeholder="www.example.com"
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                        addonAfter={
                            <Button icon={<CopyOutlined />}>Copy</Button>
                        }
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
                        prefix={<MailOutlined style={{ color: "inherit" }} />}
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Phone number"
                        placeholder="+91 (987) 654-3210"
                        value="+91 (987) 654-3210"
                        addonBefore={
                            <Select defaultValue="IN">
                                <Select.Option value="IN">IN</Select.Option>
                                <Select.Option value="US">US</Select.Option>
                            </Select>
                        }
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Sale amount"
                        placeholder="Enter amount"
                        value="1,000"
                        prefix="₹"
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                        addonAfter={
                            <Select defaultValue="INR">
                                <Select.Option value="INR">INR</Select.Option>
                                <Select.Option value="USD">USD</Select.Option>
                            </Select>
                        }
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Website"
                        placeholder="www.example.com"
                        value="www.example.com"
                        addonBefore="https://"
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Card number"
                        placeholder="XXXX-XXXX-XXXX"
                        value="1234-5678-9000"
                        prefix={<Image src="/mastercard.png" preview={false} />}
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Users"
                        placeholder="Add users"
                        value="Lana"
                        prefix={<UserChips />}
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                        helperText="This is a hint text to help user."
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Website"
                        placeholder="www.example.com"
                        value="www.example.com"
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                        addonAfter={
                            <Button icon={<CopyOutlined />}>Copy</Button>
                        }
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
                        prefix={<MailOutlined style={{ color: "inherit" }} />}
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                        helperText="This is a hint text to help user."
                        disabled
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Phone number"
                        placeholder="+91 (987) 654-3210"
                        value="+91 (987) 654-3210"
                        addonBefore={
                            <Select defaultValue="IN" disabled>
                                <Select.Option value="IN">IN</Select.Option>
                                <Select.Option value="US">US</Select.Option>
                            </Select>
                        }
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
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
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                        addonAfter={
                            // Caution: this needs to be explicitly disabled
                            <Select defaultValue="INR" disabled>
                                <Select.Option value="INR">INR</Select.Option>
                                <Select.Option value="USD">USD</Select.Option>
                            </Select>
                        }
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
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                        helperText="This is a hint text to help user."
                        disabled
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Card number"
                        placeholder="XXXX-XXXX-XXXX"
                        value="1234-5678-9000"
                        prefix={<Image src="/mastercard.png" preview={false} />}
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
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
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                        helperText="This is a hint text to help user."
                        disabled
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Website"
                        placeholder="www.example.com"
                        value="www.example.com"
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                        addonAfter={
                            <Button disabled icon={<CopyOutlined />}>
                                Copy
                            </Button>
                        }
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
                        prefix={<MailOutlined style={{ color: "inherit" }} />}
                        suffix={
                            <Tooltip title="Extra information">
                                <ExclamationCircleOutlined />
                            </Tooltip>
                        }
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Phone number"
                        placeholder="+91 (987) 654-3210"
                        addonBefore={
                            <Select defaultValue="IN">
                                <Select.Option value="IN">IN</Select.Option>
                                <Select.Option value="US">US</Select.Option>
                            </Select>
                        }
                        suffix={
                            <Tooltip title="Extra information">
                                <ExclamationCircleOutlined />
                            </Tooltip>
                        }
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Sale amount"
                        placeholder="Enter amount"
                        prefix="₹"
                        suffix={
                            <Tooltip title="Extra information">
                                <ExclamationCircleOutlined />
                            </Tooltip>
                        }
                        addonAfter={
                            <Select defaultValue="INR">
                                <Select.Option value="INR">INR</Select.Option>
                                <Select.Option value="USD">USD</Select.Option>
                            </Select>
                        }
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Website"
                        placeholder="www.example.com"
                        addonBefore="https://"
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Card number"
                        placeholder="XXXX-XXXX-XXXX"
                        prefix={<Image src="/mastercard.png" preview={false} />}
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Users"
                        placeholder="Add users"
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Website"
                        placeholder="www.example.com"
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                        addonAfter={
                            <Button icon={<CopyOutlined />}>Copy</Button>
                        }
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
                        prefix={<MailOutlined style={{ color: "inherit" }} />}
                        suffix={
                            <Tooltip title="Extra information">
                                <ExclamationCircleOutlined />
                            </Tooltip>
                        }
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Phone number"
                        placeholder="+91 (987) 654-3210"
                        value="+91 (987) 654-3210"
                        addonBefore={
                            <Select defaultValue="IN">
                                <Select.Option value="IN">IN</Select.Option>
                                <Select.Option value="US">US</Select.Option>
                            </Select>
                        }
                        suffix={
                            <Tooltip title="Extra information">
                                <ExclamationCircleOutlined />
                            </Tooltip>
                        }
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
                        suffix={
                            <Tooltip title="Extra information">
                                <ExclamationCircleOutlined />
                            </Tooltip>
                        }
                        addonAfter={
                            <Select defaultValue="INR">
                                <Select.Option value="INR">INR</Select.Option>
                                <Select.Option value="USD">USD</Select.Option>
                            </Select>
                        }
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
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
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
                        prefix={<Image src="/mastercard.png" preview={false} />}
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Users"
                        placeholder="Add users"
                        value="Lana"
                        prefix={<UserChips />}
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
                <Col span={6}>
                    <Input
                        label="Website"
                        placeholder="www.example.com"
                        value="www.example.com"
                        suffix={
                            <Tooltip title="Extra information">
                                <QuestionCircleOutlined
                                    style={{ color: "rgba(0,0,0,.45)" }}
                                />
                            </Tooltip>
                        }
                        addonAfter={
                            <Button icon={<CopyOutlined />}>Copy</Button>
                        }
                        helperText="This is a hint text to help user."
                        status="error"
                    />
                </Col>
            </Row>
        </ThemeProvider>
    ),
};
