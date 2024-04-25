import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { ThemeProvider } from "@providers/themeProvider";
import { Breadcrumb } from "./breadcrumb";
import { BreadcrumbItem } from "./breadcrumb.types";

const meta: Meta<typeof Breadcrumb> = {
    title: "Breadcrumb",
    component: Breadcrumb,
};

export default meta;
type Story = StoryObj<typeof Breadcrumb>;

const items: BreadcrumbItem[] = [
    {
        href: "/?path=/story/breadcrumb",
        title: "Breadcrumb",
    },
    {
        href: "/?path=/story/breadcrumb--playground",
        title: "Play Ground",
    },
];

const breadcrumbMappings = {
    Home: items.slice(0, 0),
    Settings: items.slice(0, 1),
    Teams: items.slice(0, 2),
};

export const PlayGround: Story = {
    argTypes: {
        items: {
            options: Object.keys(breadcrumbMappings),
            mapping: breadcrumbMappings,
            control: {
                type: "radio",
            },
        },
        highlightLast: {
            control: {
                type: "boolean",
            },
        },
        separator: {
            control: {
                type: "radio",
                options: ["slash", "arrow"],
            },
        },
    },
    args: {
        items: breadcrumbMappings.Teams,
        separator: "slash",
        highlightLast: false,
    },
    render: (args) => {
        return (
            <ThemeProvider>
                <Breadcrumb {...args} />
            </ThemeProvider>
        );
    },
};

export const Default: Story = {
    render: () => (
        <ThemeProvider>
            <Breadcrumb items={items.slice(0, 0)} />
            <Breadcrumb items={items.slice(0, 1)} />
            <Breadcrumb items={items.slice(0, 2)} />
            <Breadcrumb items={items.slice(0, 0)} separator="arrow" />
            <Breadcrumb items={items.slice(0, 1)} separator="arrow" />
            <Breadcrumb items={items.slice(0, 2)} separator="arrow" />
        </ThemeProvider>
    ),
};

export const HightlightLast: Story = {
    render: () => (
        <ThemeProvider>
            <Breadcrumb items={items.slice(0, 0)} highlightLast />
            <Breadcrumb items={items.slice(0, 1)} highlightLast />
            <Breadcrumb items={items.slice(0, 2)} highlightLast />
            <Breadcrumb
                items={items.slice(0, 0)}
                separator="arrow"
                highlightLast
            />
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
        </ThemeProvider>
    ),
};

export const handleClickEvent: Story = {
    render: () => {
        const items: BreadcrumbItem[] = [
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
