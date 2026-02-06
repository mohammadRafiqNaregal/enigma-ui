import React, { CSSProperties } from "react";
import {
    ListOutlined,
    UserOutlined,
    PieChartOutlined,
    HomeOutlined,
    BarChartSquareOutlined,
    PresentationChartOutlined,
} from "@phonepe/enigma-ui-icons";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ThemeProvider } from "@providers/themeProvider";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { Breadcrumb, BreadcrumbItem } from "@components/breadcrumb";
import { Divider } from "@components/divider";
import { Input } from "@components/input";
import { Menu } from "@components/menu";
import { MenuItem } from "@components/menu/menu.types";
import { getMenuItem } from "@components/menu/utils";
import { Layout } from ".";

const meta: Meta<typeof Layout> = {
    title: "Components/Layout",
    component: Layout,
};

export default meta;

type Story = StoryObj<typeof Layout>;

const getItems = () => {
    const items: MenuItem[] = [
        getMenuItem("Home", "home", <HomeOutlined size="small" />),

        getMenuItem(
            "Dashboard",
            "dashboard",
            <PresentationChartOutlined size="small" />,
            [
                getMenuItem("Notifications", "notifications"),
                getMenuItem("Analytics", "analytics"),
                getMenuItem("Reports", "reports"),
            ]
        ),
        getMenuItem(
            "Projects",
            "projects",
            <BarChartSquareOutlined size="small" />,
            [
                getMenuItem("Mickey Mouse", "mickey-mouse"),
                getMenuItem("Doraemon", "doraemon"),
                getMenuItem("Pokémon", "pokemon"),
            ]
        ),
        getMenuItem("Tasks", "tasks", <ListOutlined size="small" />),
        getMenuItem(
            "Reporting",
            "reporting",
            <PieChartOutlined size="small" />
        ),
        getMenuItem("Users", "users", <UserOutlined size="small" />),
    ];
    return items;
};

const MenuItemsAntIcons = getItems();

const { Sider, Content, Header } = Layout;

const specificStyles = {
    header: {
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: "80px",
    },
    content: {
        minHeight: 120,
        backgroundColor: "#fff",
        padding: "10px",
    },
    sider: {
        lineHeight: "120px",
        color: "#fff",
        backgroundColor: "#c7c9ca",
    },
    layout: {
        borderRadius: 8,
        overflow: "hidden",
        backgroundColor: "#ECEFF1",
        height: 600,
    },
    inputStyle: {
        width: "200px",
    },
    menuStyle: {
        backgroundColor: "#c7c9ca",
        width: "264px",
    },
};

const headerStyle: CSSProperties = {
    textAlign: "center",
    color: "#fff",
    paddingInline: 48,
    lineHeight: "64px",
    backgroundColor: "#4096ff",
};

const contentStyle: CSSProperties = {
    textAlign: "center",
    minHeight: 120,
    lineHeight: "120px",
    color: "#fff",
    backgroundColor: "#0958d9",
};

const siderStyle: CSSProperties = {
    textAlign: "center",
    lineHeight: "120px",
    color: "#fff",
    backgroundColor: "#1677ff",
};

const layoutStyle = {
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "#1E90FF",
    height: 600,
};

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

export const PlayGround: Story = {
    render: () => (
        <ThemeProvider>
            <Layout style={layoutStyle}>
                <Sider style={siderStyle}>Sider</Sider>
                <Layout>
                    <Header style={headerStyle}>Header</Header>
                    <Content style={contentStyle}>Content</Content>
                </Layout>
            </Layout>
        </ThemeProvider>
    ),
};

export const Examples: Story = {
    render: () => {
        const token = useEnigmaToken();

        return (
            <ThemeProvider>
                <Layout
                    style={{
                        ...specificStyles.layout,
                        fontFamily: token.fontFamily,
                    }}
                >
                    <Sider style={specificStyles.sider}>
                        <Menu
                            style={specificStyles.menuStyle}
                            mode="inline"
                            items={MenuItemsAntIcons}
                        />
                    </Sider>

                    <Layout>
                        <Header style={specificStyles.header}>
                            <Breadcrumb
                                items={items.slice(0, 1)}
                                separator="arrow"
                            />
                            <Input
                                style={specificStyles.inputStyle}
                                placeholder="Search"
                            />
                        </Header>
                        <Content style={specificStyles.content}>
                            <p>
                                Here is some text. Lorem ipsum dolor sit amet,
                                consectetur adipiscing elit, sed do eiusmod
                                tempor incididunt ut labore et dolore magna
                                aliqua.
                            </p>
                            <ul>
                                <li>List item 1</li>
                                <li>List item 2</li>
                                <li>List item 3</li>
                            </ul>
                        </Content>
                    </Layout>
                </Layout>

                <Divider></Divider>

                <Layout style={layoutStyle}>
                    <Header style={headerStyle}>Header</Header>
                    <Layout>
                        <Sider style={siderStyle}>Sider</Sider>
                        <Content style={contentStyle}>Content</Content>
                    </Layout>
                </Layout>

                <Divider></Divider>
                <Layout style={layoutStyle}>
                    <Header style={headerStyle}>Header</Header>
                    <Layout>
                        <Sider style={siderStyle}>Sider</Sider>
                        <Content style={contentStyle}>Content</Content>
                        <Sider style={siderStyle}>Sider</Sider>
                    </Layout>
                </Layout>
            </ThemeProvider>
        );
    },
};
