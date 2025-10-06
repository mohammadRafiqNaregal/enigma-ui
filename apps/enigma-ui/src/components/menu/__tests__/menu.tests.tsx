import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import {
    userEvent,
    PointerEventsCheckLevel,
} from "@testing-library/user-event";
import { Space } from "antd";
import { Menu, MenuItem, getMenuItem } from "../";

const TEST_ID = "enigma-menu";

const items: MenuItem[] = [
    getMenuItem("Home", "home"),

    getMenuItem("Dashboard", "dashboard", null, [
        getMenuItem("Notifications", "notifications"),
        getMenuItem("Analytics", "analytics"),
        getMenuItem("Reports", "reports"),
    ]),

    getMenuItem("Projects", "projects", null, [
        getMenuItem("Mickey Mouse", "mickey-mouse"),
        getMenuItem("Doraemon", "doraemon"),
        getMenuItem("Pokémon", "pokemon"),
    ]),
    getMenuItem("Tasks", "tasks"),
    getMenuItem("Reporting", "reporting"),
    getMenuItem("Users", "users"),
];

describe("Simple Menu", () => {
    test("renders menu", async () => {
        render(
            <Space direction="vertical" size="middle" style={{ width: 250 }}>
                <Menu
                    data-testid={TEST_ID}
                    style={{ width: 256 }}
                    items={items}
                />
            </Space>
        );
        const menuElement = await screen.findByTestId(TEST_ID);
        expect(menuElement).toBeInTheDocument();
    });

    test("count displayed options root", async () => {
        render(
            <Space direction="vertical" size="middle" style={{ width: 250 }}>
                <Menu
                    data-testid={TEST_ID}
                    style={{ width: 256 }}
                    items={items}
                />
            </Space>
        );
        const rootLabels = items.map(({ label }) => label);
        expect(rootLabels.length).toBeGreaterThan(0);

        for (const rootLabel of rootLabels) {
            expect(rootLabel).toBeTruthy();
            if (rootLabel) {
                const rootElement = await screen.findByText(rootLabel);
                expect(rootElement).toBeInTheDocument();
            }
        }
    });

    test("children should not be visible by default", async () => {
        render(
            <Space direction="vertical" size="middle" style={{ width: 250 }}>
                <Menu
                    data-testid={TEST_ID}
                    style={{ width: 256 }}
                    items={items}
                />
            </Space>
        );

        const menuElement = await screen.findByTestId(TEST_ID);
        expect(menuElement).toBeInTheDocument();

        const childLabels = items.reduce((prev: string[], curr: MenuItem) => {
            if (!curr.children) return prev;
            return [...prev, ...curr.children.map(({ label }) => label)];
        }, []);

        expect(childLabels.length).toBeGreaterThan(0);

        for (const childLabel of childLabels) {
            expect(childLabel).toBeTruthy();
            if (childLabel) {
                const childElement = screen.queryByText(childLabel);
                expect(childElement).toBeNull();
            }
        }
    });

    test("clicking on root menu should open submenu", async () => {
        const user = userEvent.setup();

        const dashboardLabel = "Dashboard";
        const dashboardChildLabels = ["Notifications", "Analytics", "Reports"];

        render(
            <Space direction="vertical" size="middle" style={{ width: 250 }}>
                <Menu
                    data-testid={TEST_ID}
                    style={{ width: 256 }}
                    items={items}
                />
            </Space>
        );

        const menuElement = await screen.findByTestId(TEST_ID);
        expect(menuElement).toBeInTheDocument();

        const dashboardElement = await screen.findByText(dashboardLabel);
        expect(dashboardElement).toBeInTheDocument();
        if (!dashboardElement) return;

        for (const childLabel of dashboardChildLabels) {
            if (childLabel) {
                const q = screen.queryByText(childLabel);
                expect(q).toBeNull();
            }
        }

        await user.click(dashboardElement);
        for (const childLabel of dashboardChildLabels) {
            if (childLabel) {
                await waitFor(async () => {
                    const q = await screen.findByText(childLabel);
                    expect(q).toBeInTheDocument();
                });
            }
        }
    });

    test("Default open should work", async () => {
        const dashboardLabel = "Dashboard";
        const dashboardKey = "dashboard";
        const dashboardChildLabels = ["Notifications", "Analytics", "Reports"];

        render(
            <Space direction="vertical" size="middle" style={{ width: 250 }}>
                <Menu
                    data-testid={TEST_ID}
                    style={{ width: 256 }}
                    items={items}
                    defaultOpenKeys={[dashboardKey]}
                />
            </Space>
        );

        const menuElement = await screen.findByTestId(TEST_ID);
        expect(menuElement).toBeInTheDocument();

        const dashboardElement = await screen.findByText(dashboardLabel);
        expect(dashboardElement).toBeInTheDocument();
        if (!dashboardElement) return;

        for (const childLabel of dashboardChildLabels) {
            await waitFor(async () => {
                const q = await screen.findByText(childLabel);
                expect(q).toBeInTheDocument();
            });
        }
    });

    test("click handlers should work", async () => {
        // disable pointer-events: none check or else it throws error without running tests properly
        const user = userEvent.setup({
            pointerEventsCheck: PointerEventsCheckLevel.Never,
        });

        const dashboardKey = "dashboard";
        const usersLabel = "Users";
        const NotificationLabel = "Notifications";

        const clickHandler = jest.fn();

        render(
            <Space direction="vertical" size="middle" style={{ width: 250 }}>
                <Menu
                    data-testid={TEST_ID}
                    style={{ width: 256 }}
                    items={items}
                    defaultOpenKeys={[dashboardKey]}
                    onClick={clickHandler}
                />
            </Space>
        );

        const menuElement = await screen.findByTestId(TEST_ID);
        expect(menuElement).toBeInTheDocument();

        const usersElement = await screen.findByText(usersLabel);
        expect(usersElement).toBeInTheDocument();
        if (!usersElement) return;

        const notificationElement = await screen.findByText(NotificationLabel);
        expect(notificationElement).toBeInTheDocument();
        if (!notificationElement) return;

        await user.click(usersElement);
        expect(clickHandler).toBeCalledTimes(1);

        await user.click(notificationElement);
        expect(clickHandler).toBeCalledTimes(2);
    });
});

describe("Menu with icon", () => {
    test("Custom icon classnames existence", () => {
        render(
            <Menu
                data-testid={TEST_ID}
                style={{ width: 256 }}
                items={items}
                mode="vertical"
            />
        );

        expect(
            screen.getByTestId(TEST_ID).querySelector(".ant-menu-item")
        ).toBeInTheDocument();

        expect(
            screen.getByTestId(TEST_ID).querySelector(".ant-menu-submenu-title")
        ).toBeInTheDocument();

        expect(
            screen.getByTestId(TEST_ID).querySelector(".ant-menu-title-content")
        ).toBeInTheDocument();
    });
});
