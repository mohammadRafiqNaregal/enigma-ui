import React from "react";
import styled from "@emotion/styled";
import { UserOutlined } from "@phonepe/enigma-ui-icons";
import type { Meta, StoryObj } from "@storybook/react";
import { Divider, Space } from "antd";
import { ThemeProvider } from "@providers/themeProvider";
import { Size } from "@type/sizing";
import { Avatar } from "@components/avatar";
import { Text } from "@components/typography";
import { Select } from "./select";
import { BaseOptionProps } from "./select.types";

const { Option } = Select;

type Story = StoryObj<typeof Select>;

const meta: Meta<typeof Select> = {
    title: "Select",
    component: Select,
};

export default meta;

const DotIcon = styled.span`
    display: inline-block;
    width: 8px;
    height: 8px;
    background-color: #12b76a;
    border-radius: 50%;
`;

const CustomUserIcon = () => (
    <div
        style={{
            display: "flex",
            alignItems: "center",
        }}
    >
        <UserOutlined size="small" />
    </div>
);

const Users: BaseOptionProps[] = [
    {
        label: "Ankur Parihar",
        value: "@ankurparihar",
    },
    {
        label: "Malkeet Singh",
        value: "@malkeet.singh",
    },
    {
        label: "Shikhar Kapoor",
        value: "@shikhar.kapoor",
    },
    {
        label: "Lusan Das",
        value: "@lusan",
    },
    {
        label: "Vivek",
        value: "@vivek.1",
    },
    {
        label: "Rohit Singh",
        value: "@rohit.singh3",
    },
    {
        label: "John Wick",
        value: "@john.wick",
    },
    {
        label: "Bruce Wayne",
        value: "@batman",
    },
    {
        label: "Jane Doe",
        value: "@heeriye",
    },
    {
        label: "Oggy",
        value: "@oggy",
    },
];

const PlayGroundOptions = {
    simple: "simple",
    handles: Users.map(({ label, value }) => (
        <Option key={value} label={label} value={value}>
            <Space align="center" style={{ height: "100%" }}>
                {label} <Text type="secondary">{value}</Text>
            </Space>
        </Option>
    )),
};

export const PlayGround: Story = {
    argTypes: {
        size: {
            control: {
                type: "radio",
            },
            options: ["medium", "large"],
        },
        disabled: {
            control: {
                type: "boolean",
            },
        },
        options: {
            options: Object.keys(PlayGroundOptions),
            mapping: PlayGroundOptions,
            control: {
                type: "select",
            },
        },
        showSearch: {
            control: {
                type: "boolean",
            },
        },
        tags: {
            control: {
                type: "boolean",
            },
        },
    },
    args: {
        options: PlayGroundOptions.handles,
        size: Size.medium,
        disabled: false,
        showSearch: false,
        tags: false,
        defaultValue: "@john.wick",
        label: "Select User",
        required: true,
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    render: ({ options, tags, ...rest }: any) => {
        if (options === PlayGroundOptions.simple) {
            return (
                <ThemeProvider>
                    <Space direction="vertical" style={{ width: 360 }}>
                        <Select
                            options={Users}
                            {...(tags && { mode: "tags" })}
                            {...rest}
                        />
                    </Space>
                </ThemeProvider>
            );
        }

        return (
            <ThemeProvider>
                <Space direction="vertical" style={{ width: 360 }}>
                    <Select
                        optionLabelProp="label"
                        {...(tags && { mode: "tags" })}
                        {...rest}
                    >
                        {options}
                    </Select>
                </Space>
            </ThemeProvider>
        );
    },
};

export const Default: Story = {
    render: () => (
        <ThemeProvider>
            <Space direction="horizontal" split={<Divider type="vertical" />}>
                <Space
                    direction="vertical"
                    size="middle"
                    style={{ width: 360 }}
                >
                    <Divider>Default</Divider>
                    <Select options={Users} />
                </Space>
                <Space
                    direction="vertical"
                    size="middle"
                    style={{ width: 360 }}
                >
                    <Divider>With initial value</Divider>
                    <Select options={Users} defaultValue="@john.wick" />
                </Space>
                <Space
                    direction="vertical"
                    size="middle"
                    style={{ width: 360 }}
                >
                    <Divider>With handles</Divider>
                    <Select defaultValue="@john.wick" optionLabelProp="label">
                        {Users.map(({ label, value }) => (
                            <Option key={value} label={label} value={value}>
                                <Space>
                                    {label}{" "}
                                    <Text type="secondary">{value}</Text>
                                </Space>
                            </Option>
                        ))}
                    </Select>
                </Space>
            </Space>
        </ThemeProvider>
    ),
};

export const Labels: Story = {
    render: () => (
        <ThemeProvider>
            <Space direction="horizontal" split={<Divider type="vertical" />}>
                <Space
                    direction="vertical"
                    size="middle"
                    style={{ width: 360 }}
                >
                    <Divider>Default</Divider>
                    <Select
                        label="Select users"
                        helperText="Select users who love animals"
                        options={Users}
                    />
                </Space>
                <Space
                    direction="vertical"
                    size="middle"
                    style={{ width: 360 }}
                >
                    <Divider>Required</Divider>
                    <Select
                        label="Select users"
                        helperText="Select users who definitely love animals"
                        options={Users}
                        defaultValue="@john.wick"
                        required
                    />
                </Space>
            </Space>
        </ThemeProvider>
    ),
};

export const Icons: Story = {
    render: () => (
        <ThemeProvider>
            <Space direction="horizontal" split={<Divider type="vertical" />}>
                <Space
                    direction="vertical"
                    size="middle"
                    style={{ width: 360 }}
                >
                    <Divider>Same icon</Divider>
                    <Select optionLabelProp="label">
                        {Users.map(({ label, value }) => (
                            <Option key={value} label={label} value={value}>
                                <Space>
                                    <CustomUserIcon />
                                    {label}
                                </Space>
                            </Option>
                        ))}
                    </Select>
                </Space>
                <Space
                    direction="vertical"
                    size="middle"
                    style={{ width: 360 }}
                >
                    <Divider>Dot icon</Divider>
                    <Select optionLabelProp="label">
                        {Users.map(({ label, value }) => (
                            <Option key={value} label={label} value={value}>
                                <Space>
                                    <DotIcon />
                                    {label}
                                </Space>
                            </Option>
                        ))}
                    </Select>
                </Space>
                <Space
                    direction="vertical"
                    size="middle"
                    style={{ width: 360 }}
                >
                    <Divider>Avatar + Handles</Divider>
                    <Select optionLabelProp="label">
                        {Users.map(({ label, value }) => (
                            <Option key={value} label={label} value={value}>
                                <Space>
                                    <Avatar
                                        size="small"
                                        src={`https://github.com/${value
                                            ?.toString()
                                            .substring(1)}.png?size=24`}
                                    />
                                    {label}{" "}
                                    <Text type="secondary">{value}</Text>
                                </Space>
                            </Option>
                        ))}
                    </Select>
                </Space>
                <Space
                    direction="vertical"
                    size="middle"
                    style={{ width: 360 }}
                >
                    <Divider>Selected</Divider>
                    <Select
                        optionLabelProp="label"
                        defaultValue="@ankurparihar"
                    >
                        {Users.map(({ label, value }) => (
                            <Option
                                key={value}
                                label={
                                    <Space>
                                        <Avatar
                                            size="small"
                                            src={`https://github.com/${value
                                                ?.toString()
                                                .substring(1)}.png?size=24`}
                                        />
                                        {label}
                                    </Space>
                                }
                                value={value}
                            >
                                <Avatar
                                    size="small"
                                    src={`https://github.com/${value
                                        ?.toString()
                                        .substring(1)}.png?size=24`}
                                />
                                {label} <Text type="secondary">{value}</Text>
                            </Option>
                        ))}
                    </Select>
                </Space>
            </Space>
        </ThemeProvider>
    ),
};

export const Search: Story = {
    render: () => (
        <ThemeProvider>
            <Space direction="horizontal" split={<Divider type="vertical" />}>
                <Space
                    direction="vertical"
                    size="middle"
                    style={{ width: 360 }}
                >
                    <Divider>Empty Selection</Divider>
                    <Select optionLabelProp="label" showSearch>
                        {Users.map(({ label, value }) => (
                            <Option key={value} label={label} value={value}>
                                <Space>
                                    <Avatar
                                        size="small"
                                        src={`https://github.com/${value
                                            ?.toString()
                                            .substring(1)}.png?size=24`}
                                    />
                                    {label}{" "}
                                    <Text type="secondary">{value}</Text>
                                </Space>
                            </Option>
                        ))}
                    </Select>
                </Space>
                <Space
                    direction="vertical"
                    size="middle"
                    style={{ width: 360 }}
                >
                    <Divider>Selection</Divider>
                    <Select
                        optionLabelProp="label"
                        defaultValue="@malkeet.singh"
                        showSearch
                    >
                        {Users.map(({ label, value }) => (
                            <Option
                                key={value}
                                label={
                                    <Space>
                                        <Avatar
                                            size="small"
                                            src={`https://github.com/${value
                                                ?.toString()
                                                .substring(1)}.png?size=24`}
                                        />
                                        {label}
                                    </Space>
                                }
                                value={value}
                            >
                                <Space>
                                    <Avatar
                                        size="small"
                                        src={`https://github.com/${value
                                            ?.toString()
                                            .substring(1)}.png?size=24`}
                                    />
                                    {label}{" "}
                                    <Text type="secondary">{value}</Text>
                                </Space>
                            </Option>
                        ))}
                    </Select>
                </Space>
            </Space>
        </ThemeProvider>
    ),
};

export const Tags: Story = {
    render: () => (
        <ThemeProvider>
            <Space direction="horizontal" split={<Divider type="vertical" />}>
                <Space
                    direction="vertical"
                    size="middle"
                    style={{ width: 360, height: 400 }}
                >
                    <Divider>Zero</Divider>
                    <Select optionLabelProp="label" mode="tags">
                        {Users.map(({ label, value }) => (
                            <Option key={value} label={label} value={value}>
                                <Space>
                                    <CustomUserIcon />
                                    {label}
                                </Space>
                            </Option>
                        ))}
                    </Select>
                </Space>
                <Space
                    direction="vertical"
                    size="middle"
                    style={{ width: 360, height: 400 }}
                >
                    <Divider>Underflow</Divider>
                    <Select
                        optionLabelProp="label"
                        mode="tags"
                        defaultValue={["@ankurparihar", "@heeriye", "october"]}
                    >
                        {Users.map(({ label, value }) => (
                            <Option key={value} label={label} value={value}>
                                <Space>
                                    <CustomUserIcon />
                                    {label}
                                </Space>
                            </Option>
                        ))}
                    </Select>
                </Space>
                <Space
                    direction="vertical"
                    size="middle"
                    style={{ width: 360, height: 400 }}
                >
                    <Divider>Overflow responsive</Divider>
                    <Select
                        optionLabelProp="label"
                        mode="tags"
                        defaultValue={[
                            "@malkeet.singh",
                            "@rohit.singh3",
                            "@lusan",
                            "@sravya",
                        ]}
                    >
                        {Users.map(({ label, value }) => (
                            <Option key={value} label={label} value={value}>
                                <Space>
                                    <CustomUserIcon />
                                    {label}
                                </Space>
                            </Option>
                        ))}
                    </Select>
                </Space>
                <Space
                    direction="vertical"
                    size="middle"
                    style={{ width: 360, height: 400 }}
                >
                    <Divider>Overflow fixed</Divider>
                    <Select
                        optionLabelProp="label"
                        mode="tags"
                        maxTagCount="responsive"
                        defaultValue={[
                            "@malkeet.singh",
                            "@rohit.singh3",
                            "@lusan",
                            "@sravya",
                        ]}
                    >
                        {Users.map(({ label, value }) => (
                            <Option key={value} label={label} value={value}>
                                <Space>
                                    <CustomUserIcon />
                                    {label}
                                </Space>
                            </Option>
                        ))}
                    </Select>
                </Space>
            </Space>
        </ThemeProvider>
    ),
};
