import React from "react";
import {
    UsersOutlined,
    PieChartOutlined,
    HomeOutlined,
    BarChartSquareOutlined as DashboardOutlined,
    WidgetsOutlined,
    ListOutlined,
} from "@phonepe/enigma-ui-icons";
import styled from "@emotion/styled";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Space } from "antd";
import { ThemeProvider } from "@providers/themeProvider";
import { Menu } from "./menu";
import { MenuItem } from "./menu.types";
import { getMenuItem } from "./utils";

const MenuWithBackground = styled(Menu)`
    background-color: #f9fafb;
    width: 256px;
`;

const meta: Meta<typeof Menu> = {
    title: "Components/Menu",
    component: Menu,
};

export default meta;
type Story = StoryObj<typeof Menu>;

const getItems = () => {
    const items: MenuItem[] = [
        getMenuItem("Home", "home", <HomeOutlined size="small" />),

        getMenuItem(
            "Dashboard",
            "dashboard",
            <DashboardOutlined size="small" />,
            [
                getMenuItem("Notifications", "notifications"),
                getMenuItem("Analytics", "analytics"),
                getMenuItem("Reports", "reports"),
            ]
        ),
        getMenuItem("Projects", "projects", <WidgetsOutlined size="small" />, [
            getMenuItem("Mickey Mouse", "mickey-mouse"),
            getMenuItem("Doraemon", "doraemon"),
            getMenuItem("Pokémon", "pokemon"),
        ]),
        getMenuItem("Tasks", "tasks", <ListOutlined size="small" />),
        getMenuItem(
            "Reporting",
            "reporting",
            <PieChartOutlined size="small" />
        ),
        getMenuItem("Users", "users", <UsersOutlined size="small" />),
    ];
    return items;
};

const MenuItemsSVGIcons = getItems();

export const PlayGround: Story = {
    argTypes: {
        mode: {
            control: {
                type: "radio",
            },
            options: ["vertical", "inline", "horizontal"],
        },
        inlineCollapsed: {
            control: {
                type: "boolean",
            },
        },
    },
    args: {
        mode: "inline",
        inlineCollapsed: false,
    },
    render: (args) => {
        return (
            <ThemeProvider>
                <Menu
                    {...args}
                    style={{
                        maxWidth: args.mode === "horizontal" ? "unset" : 250,
                    }}
                    items={MenuItemsSVGIcons}
                />
            </ThemeProvider>
        );
    },
};

export const Default: Story = {
    render: () => (
        <ThemeProvider>
            <Menu
                style={{ width: 256 }}
                mode="inline"
                items={MenuItemsSVGIcons}
            />
        </ThemeProvider>
    ),
};

export const WithBackgroundColor: Story = {
    render: () => (
        <ThemeProvider>
            <Space direction="vertical" size="middle">
                <MenuWithBackground mode="inline" items={MenuItemsSVGIcons} />
            </Space>
        </ThemeProvider>
    ),
};

export const Vertical: Story = {
    render: () => (
        <ThemeProvider>
            <Menu
                style={{ width: 256 }}
                mode="vertical"
                items={MenuItemsSVGIcons}
            />
        </ThemeProvider>
    ),
};

export const Collapsed: Story = {
    render: () => (
        <ThemeProvider>
            <Menu
                mode="inline"
                items={MenuItemsSVGIcons}
                inlineCollapsed={true}
            />
        </ThemeProvider>
    ),
};

export const SVGIcons: Story = {
    render: () => (
        <ThemeProvider>
            <Space
                direction="horizontal"
                style={{
                    alignItems: "flex-start",
                }}
            >
                <Space direction="vertical" size="middle">
                    <Menu
                        mode="inline"
                        items={MenuItemsSVGIcons}
                        inlineCollapsed={true}
                    />
                </Space>
                <Space
                    direction="vertical"
                    size="middle"
                    style={{ width: 360 }}
                >
                    <Menu
                        mode="inline"
                        items={MenuItemsSVGIcons}
                        inlineCollapsed={false}
                    />
                </Space>
                <Space
                    direction="vertical"
                    size="middle"
                    style={{ width: 360 }}
                >
                    <Menu
                        mode="vertical"
                        items={MenuItemsSVGIcons}
                        inlineCollapsed={false}
                    />
                </Space>
            </Space>
        </ThemeProvider>
    ),
};

export const Groups: Story = {
    render: () => {
        const items: MenuItem[] = [
            getMenuItem(
                "Placements",
                "placements",
                null,
                [
                    getMenuItem("In-app Channel", "placements.in-app", null, [
                        getMenuItem(
                            "Push notifications",
                            "placements.in-app.push"
                        ),
                        getMenuItem("Inbox", "placements.in-app.inbox"),
                        getMenuItem("Widgets", "placements.in-app.widgets"),
                        getMenuItem(
                            "Interstitial",
                            "placements.in-app.interstitial"
                        ),
                    ]),
                    getMenuItem("Off-app Channel", "placements.off-app", null, [
                        getMenuItem("Email", "placements.off-app.email"),
                        getMenuItem("SMS", "placements.off-app.sms"),
                    ]),
                ],
                "group"
            ),
            getMenuItem(
                "Settings",
                "settings",
                null,
                [
                    getMenuItem("Data sources", "settings.data-sources"),
                    getMenuItem("Deeplinking", "settings.deeplinking"),
                    getMenuItem("Experimentation", "settings.experimentation"),
                ],
                "group"
            ),
        ];

        return (
            <ThemeProvider>
                <Space
                    direction="vertical"
                    size="middle"
                    style={{ width: 250 }}
                >
                    <Menu
                        mode="inline"
                        items={items}
                        defaultOpenKeys={["placements.in-app"]}
                        inlineCollapsed={false}
                    />
                </Space>
            </ThemeProvider>
        );
    },
};
