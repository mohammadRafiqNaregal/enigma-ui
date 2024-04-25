import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Breadcrumb } from "../breadcrumb";

const items = [
    {
        title: "settings",
        href: "/settings/",
    },
];

describe("render breadcrumb", () => {
    test("only home icon", () => {
        render(<Breadcrumb items={items} />);
        const buttonElement = screen.getByRole("navigation");
        expect(buttonElement).toBeInTheDocument();
    });
});

const itemsWithOnclick = [
    {
        title: "Alert",
        href: "/settings/",
        onClick: () => {},
    },
];

describe("breadcrumb items onclick", () => {
    test("onClick of item should be called", async () => {
        const fn = jest.fn();
        itemsWithOnclick[0].onClick = fn;
        render(<Breadcrumb items={itemsWithOnclick} />);
        const buttonElement = screen.getByText("Alert");
        fireEvent.click(buttonElement);
        expect(fn).toBeCalled();
    });
});
