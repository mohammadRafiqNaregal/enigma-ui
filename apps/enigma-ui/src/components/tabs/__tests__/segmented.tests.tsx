import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { Segmented } from "../segmented";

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
    {
        key: "3",
        label: "Tab 3",
        children: "Content of Tab 3",
        disabled: true,
    },
];

it("renders with default size and first item active", () => {
    render(<Segmented hasContent items={tabItems} />);

    expect(screen.getByText("Content of Tab 1")).toBeInTheDocument();
});
it("renders with empty list", () => {
    const { getByTestId } = render(
        <Segmented hasContent items={[]} data-testid="enigma-tab-segmented" />
    );

    expect(getByTestId("enigma-tab-segmented")).toBeInTheDocument();
});

it("switches tabs on click", () => {
    render(<Segmented hasContent items={tabItems} />);

    const tab2 = screen.getByText("Tab 2");

    const content1 = screen.getByText("Content of Tab 1");
    expect(content1).toBeVisible();

    fireEvent.click(tab2);

    const content2 = screen.getByText("Content of Tab 2");
    expect(content2).toBeVisible();
    expect(content1).not.toHaveTextContent("Content of Tab 1");
});
it("does not change content when a disabled segment is clicked", () => {
    render(<Segmented hasContent items={tabItems} />);

    fireEvent.click(screen.getByText("Tab 3"));

    expect(screen.getByText("Content of Tab 1")).toBeInTheDocument();
});
