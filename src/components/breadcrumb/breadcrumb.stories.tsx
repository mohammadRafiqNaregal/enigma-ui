import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { colors } from "@css/variables";
import { ThemeProvider } from "@providers/themeProvider";
import { HomeIcon } from "@src/assets/icons";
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
        href: "/",
        title: <HomeIcon color={colors.gray500} />,
    },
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
    Home: items.slice(0, 1),
    Settings: items.slice(0, 2),
    Teams: items.slice(0, 3),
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
                title: <HomeIcon color={colors.gray500} />,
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
