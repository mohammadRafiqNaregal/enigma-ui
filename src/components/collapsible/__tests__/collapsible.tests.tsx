import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent, {
    PointerEventsCheckLevel,
} from "@testing-library/user-event";
import { Collapsible } from "../collapsible";

describe("Collapsible Component", () => {
    // Define your tab items data for testing
    const collapseItems = [
        {
            key: "1",
            label: "Collapsible Header 1",
            children: "Content 1",
        },
        {
            key: "2",
            label: "Collapsible Header 2",
            children: "Content 2",
        },
    ];

    it("renders collapsible", () => {
        render(<Collapsible items={collapseItems} />);
        const collapsible = screen.getByText(collapseItems[0].label);
        expect(collapsible).toBeInTheDocument();
    });

    it("renders collapsible content on click of header", async () => {
        const user = userEvent.setup();
        render(<Collapsible items={collapseItems} />);
        const collapsible = screen.getByText(collapseItems[0].label);
        expect(collapsible).toBeInTheDocument();
        await user.click(collapsible);
        const content1 = screen.getByText(collapseItems[0].children);
        expect(content1).toBeVisible();
        // remove collapsible content on click
        await user.click(collapsible);
        expect(content1).not.toBeVisible();
    });
    it("renders disabled collapsible", async () => {
        // disable pointer-events: none check or else it throws error without running tests properly
        const user = userEvent.setup({
            pointerEventsCheck: PointerEventsCheckLevel.Never,
        });
        const onClick = jest.fn();
        render(
            <Collapsible items={collapseItems} disabled onChange={onClick} />
        );
        const collapsible = screen.getByText(collapseItems[0].label);
        expect(collapsible).toBeInTheDocument();
        if (collapsible) {
            await user.click(collapsible);
            expect(onClick).toBeCalledTimes(0);
        }
    });
});
