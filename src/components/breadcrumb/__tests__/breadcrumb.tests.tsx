import React from "react";
import { render, screen } from "@testing-library/react";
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
