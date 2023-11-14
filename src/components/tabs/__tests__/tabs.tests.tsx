import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Tabs } from "../tabs"; // Import your Tabs component

describe("Tabs Component", () => {
    // Define your tab items data for testing
    const tabItems = [
        {
            key: "1",
            label: "Tab 1",
            children: "Content of Tab 1",
        },
        {
            key: "2",
            label: "Tab 2",
            children: "Content of Tab 2",
        },
    ];

    it("renders tabs with default type", () => {
        render(<Tabs items={tabItems} />);
        // Check if the tabs are rendered with default type
        const tabs = screen.getByRole("tablist");
        expect(tabs).toBeInTheDocument();
    });

    it("renders tabs with primary type", () => {
        const { container } = render(<Tabs items={tabItems} type="primary" />);
        // Check if the tabs are rendered with custom type
        const tabsClass = container.getElementsByClassName("ant-tabs");
        expect(tabsClass.length).toBe(1);
    });
    it("renders tabs with secondary type", () => {
        const { container } = render(
            <Tabs items={tabItems} type="secondary" />
        );
        // Check if the tabs are rendered with custom type
        const tabsClass = container.getElementsByClassName("ant-tabs-card");
        expect(tabsClass.length).toBe(1);
    });
    it("renders horizontal tabs", () => {
        const { container } = render(
            <Tabs items={tabItems} tabPosition="top" />
        );

        // Check if horizontal tabs are rendered
        const tabsClass = container.getElementsByClassName("ant-tabs-top");
        expect(tabsClass.length).toBe(1);

        // You can also check for the presence of specific tab labels or other elements for horizontal tabs
        const tab1 = screen.getByText("Tab 1");
        const tab2 = screen.getByText("Tab 2");
        expect(tab1).toBeInTheDocument();
        expect(tab2).toBeInTheDocument();
    });

    it("renders vertical tabs", () => {
        const { container } = render(
            <Tabs items={tabItems} tabPosition="left" />
        );

        // Check if vertical tabs are rendered
        const tabsClass = container.getElementsByClassName("ant-tabs-left");
        expect(tabsClass.length).toBe(1);

        // You can also check for the presence of specific tab labels or other elements for vertical tabs
        const tab1 = screen.getByText("Tab 1");
        const tab2 = screen.getByText("Tab 2");
        expect(tab1).toBeInTheDocument();
        expect(tab2).toBeInTheDocument();
    });
    it("switches tabs on click", () => {
        render(<Tabs items={tabItems} />);
        // Get tab elements
        // const tab1 = screen.getByText("Tab 1");
        const tab2 = screen.getByText("Tab 2");

        // Initially, the content of Tab 1 should be visible
        const content1 = screen.getByText("Content of Tab 1");
        expect(content1).toBeVisible();

        // Click on Tab 2
        fireEvent.click(tab2);

        // Now, the content of Tab 2 should be visible
        const content2 = screen.getByText("Content of Tab 2");
        expect(content2).toBeVisible();
        expect(content1).not.toBeVisible();
    });
});
