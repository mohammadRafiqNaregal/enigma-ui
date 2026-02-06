import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Space } from "antd";
import { HomeOutlined } from "@phonepe/enigma-ui-icons";
import { ThemeProvider } from "@providers/themeProvider";
import { BaseOptionProps, Select } from "@components/select";
import { colors } from "@css/variables";
import { Breadcrumb } from "./breadcrumb";
import { BreadcrumbItem } from "./breadcrumb.types";

const meta: Meta<typeof Breadcrumb> = {
    title: "Components/Breadcrumb",
    component: Breadcrumb,
};

export default meta;
type Story = StoryObj<typeof Breadcrumb>;

const items: BreadcrumbItem[] = [
    {
        href: "/",
        title: <HomeOutlined color={colors.gray500} />,
    },
    {
        href: "/?path=/story/breadcrumb--default",
        title: "Breadcrumb",
    },
    {
        href: "/?path=/story/breadcrumb--play-ground",
        title: "Play Ground",
    },
];

const breadcrumbPathOptions: BaseOptionProps[] = [
    {
        label: "Home",
        value: 1,
    },
    {
        label: "Home -> Breadcrumb",
        value: 2,
    },
    {
        label: "Home -> Breadcrumb -> Playground",
        value: 3,
    },
];

export const PlayGround: Story = {
    render: (args) => {
        const [breadcrumbsLength, setBreadcrumbsLength] = useState(3);
        return (
            <ThemeProvider>
                <Space size={30} direction="vertical" style={{ width: "100%" }}>
                    <Select
                        defaultValue={3}
                        label="Choose Breadcrumbs length"
                        onChange={(value) =>
                            setBreadcrumbsLength(value as number)
                        }
                    >
                        {breadcrumbPathOptions.map(({ label, value }) => (
                            <Select.Option key={value} value={value}>
                                {label}
                            </Select.Option>
                        ))}
                    </Select>
                    <Breadcrumb
                        {...args}
                        items={items.slice(0, breadcrumbsLength)}
                    />
                </Space>
            </ThemeProvider>
        );
    },
};

export const Default: Story = {
    render: () => (
        <ThemeProvider>
            <Breadcrumb items={items.slice(1, 2)} />
            <Breadcrumb items={items.slice(1, 3)} />
            <Breadcrumb items={items.slice(1, 3)} separator="arrow" />
        </ThemeProvider>
    ),
};

export const HightlightLast: Story = {
    render: () => (
        <ThemeProvider>
            <Breadcrumb items={items.slice(0, 1)} highlightLast />
            <Breadcrumb items={items.slice(0, 2)} highlightLast />
            <Breadcrumb items={items.slice(0, 3)} highlightLast />
            <Breadcrumb
                items={items.slice(0, 1)}
                separator="arrow"
                highlightLast
            />
            <Breadcrumb
                items={items.slice(0, 2)}
                separator="arrow"
                highlightLast
            />
            <Breadcrumb
                items={items.slice(0, 3)}
                separator="arrow"
                highlightLast
            />
        </ThemeProvider>
    ),
};

export const handleClickEvent: Story = {
    render: () => {
        const items: BreadcrumbItem[] = [
            {
                href: "/",
                title: <HomeOutlined color={colors.gray500} />,
            },

            {
                href: "/?path=/story/breadcrumb",
                title: "Breadcrumb",
                onClick: () => alert("I am clicked"),
            },
        ];
        return (
            <ThemeProvider>
                <Breadcrumb items={items} />
            </ThemeProvider>
        );
    },
};
