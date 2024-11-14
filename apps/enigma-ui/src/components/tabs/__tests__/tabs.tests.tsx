import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { internalTokens } from "@constants/tokens";
import { Tabs } from "../tabs"; // Import your Tabs component
import { TabType } from "../tabs.types";

const TABS_CLASS_NAME = "tab-test-class";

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

    it("renders tabs with correct border radius when primary type is used", async () => {
        const { container } = render(
            <Tabs
                className={TABS_CLASS_NAME}
                items={tabItems}
                type={TabType.primary}
            />
        );

        await waitFor(() => {
            expect(
                container.getElementsByClassName(TABS_CLASS_NAME)[0]
            ).toHaveStyleRule("border-radius", internalTokens.radius.radiusSm, {
                target: ".ant-tabs-tab",
            });
        });
    });
    it("renders tabs with correct border radius when segmented type is used", async () => {
        const { container } = render(
            <Tabs
                className={TABS_CLASS_NAME}
                items={tabItems}
                type={TabType.segmented}
            />
        );

        await waitFor(() => {
            expect(
                container.getElementsByClassName(TABS_CLASS_NAME)[0]
            ).toHaveStyleRule("border-radius", internalTokens.radius.radiusMd);
        });
    });

    it("renders tabs with primary type", () => {
        const { getByTestId } = render(
            <Tabs
                items={tabItems}
                type={TabType.primary}
                data-testid="enigma-tabs"
            />
        );
        // Check if the tabs are rendered with custom type
        expect(getByTestId("enigma-tabs")).toBeInTheDocument();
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
