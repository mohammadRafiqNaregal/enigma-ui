import React from "react";
import Icon, {
    CheckSquareOutlined,
    DashboardOutlined,
    HomeOutlined,
    PieChartOutlined,
    ProjectOutlined,
    UserOutlined,
} from "@ant-design/icons";
import styled from "@emotion/styled";
import type { Meta, StoryObj } from "@storybook/react";
import { Space } from "antd";
import { ThemeProvider } from "@providers/themeProvider";
import { Menu } from "./menu";
import { MenuItem } from "./menu.types";
import { getMenuItem } from "./utils";

interface MenuIconProps {
    src?: string;
}

const SVGIcon = ({ src }: MenuIconProps) => (
    <Icon component={() => <img src={src} width={14} height={14} />} />
);

const MenuWithBackground = styled(Menu)`
    background-color: #f9fafb;
    width: 256px;
`;

const meta: Meta<typeof Menu> = {
    title: "Menu",
    component: Menu,
};

export default meta;
type Story = StoryObj<typeof Menu>;

const getItems = (options: { useAntdIcons?: boolean } = {}) => {
    const { useAntdIcons = false } = options;
    const items: MenuItem[] = [
        getMenuItem(
            "Home",
            "home",
            useAntdIcons ? <HomeOutlined /> : <SVGIcon src="/home.svg" />
        ),

        getMenuItem(
            "Dashboard",
            "dashboard",
            useAntdIcons ? (
                <DashboardOutlined />
            ) : (
                <SVGIcon src="/bar-chart-square.svg" />
            ),
            [
                getMenuItem("Notifications", "notifications"),
                getMenuItem("Analytics", "analytics"),
                getMenuItem("Reports", "reports"),
            ]
        ),

        // { type: "divider" },

        getMenuItem(
            "Projects",
            "projects",
            useAntdIcons ? (
                <ProjectOutlined />
            ) : (
                <SVGIcon src="/layers-three.svg" />
            ),
            [
                getMenuItem("Mickey Mouse", "mickey-mouse"),
                getMenuItem("Doraemon", "doraemon"),
                getMenuItem("Pokémon", "pokemon"),
            ]
        ),
        getMenuItem(
            "Tasks",
            "tasks",
            useAntdIcons ? (
                <CheckSquareOutlined />
            ) : (
                <SVGIcon src="/check-done.svg" />
            )
        ),
        getMenuItem(
            "Reporting",
            "reporting",
            useAntdIcons ? (
                <PieChartOutlined />
            ) : (
                <SVGIcon src="/pie-chart.svg" />
            )
        ),
        getMenuItem(
            "Users",
            "users",
            useAntdIcons ? <UserOutlined /> : <SVGIcon src="/users.svg" />
        ),
    ];
    return items;
};

const MenuItemsSVGIcons = getItems();
const MenuItemsAntIcons = getItems({ useAntdIcons: true });

export const Default: Story = {
    render: () => (
        <ThemeProvider>
            <Menu
                style={{ width: 256 }}
                mode="inline"
                items={MenuItemsAntIcons}
            />
        </ThemeProvider>
    ),
};

export const WithBackgroundColor: Story = {
    render: () => (
        <ThemeProvider>
            <Space direction="vertical" size="middle">
                <MenuWithBackground mode="inline" items={MenuItemsAntIcons} />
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
                items={MenuItemsAntIcons}
            />
        </ThemeProvider>
    ),
};

export const Collapsed: Story = {
    render: () => (
        <ThemeProvider>
            <Menu
                mode="inline"
                items={MenuItemsAntIcons}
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
