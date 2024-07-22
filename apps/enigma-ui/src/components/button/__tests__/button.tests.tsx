import React from "react";
import { render, screen } from "@testing-library/react";
import {
    PointerEventsCheckLevel,
    userEvent,
} from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { Button } from "../button";

describe("render button variants", () => {
    test("Renders Primary button with regular size", () => {
        render(<Button type="primary" size="regular" />);
        const buttonElement = screen.getByRole("button");
        expect(buttonElement).toBeInTheDocument();
    });
    test("Renders Primary button with medium size", () => {
        render(<Button type="primary" size="medium" />);
        const buttonElement = screen.getByRole("button");
        expect(buttonElement).toBeInTheDocument();
    });
    test("Renders Primary button with small size", () => {
        render(<Button type="primary" size="small" />);
        const buttonElement = screen.getByRole("button");
        expect(buttonElement).toBeInTheDocument();
    });
    test("Renders Secondary button", () => {
        render(<Button />);
        const buttonElement = screen.getByRole("button");
        expect(buttonElement).toBeInTheDocument();
    });

    test("Renders Tertiary button", () => {
        render(<Button type="tertiary" />);
        const buttonElement = screen.getByRole("button");
        expect(buttonElement).toBeInTheDocument();
    });

    test("Renders Dashed button", () => {
        render(<Button type="dashed" />);
        const buttonElement = screen.getByRole("button");
        expect(buttonElement).toBeInTheDocument();
    });

    test("Renders Link button", () => {
        render(<Button type="link" />);
        const buttonElement = screen.getByRole("button");
        expect(buttonElement).toBeInTheDocument();
    });

    test("Renders Text button", () => {
        render(<Button type="text" />);
        const buttonElement = screen.getByRole("button");
        expect(buttonElement).toBeInTheDocument();
    });

    test("Click event handling", async () => {
        const user = userEvent.setup();

        const handleClick = jest.fn();
        render(<Button onClick={handleClick} />);
        const buttonElement = screen.getByRole("button");
        expect(buttonElement).not.toBeNull();
        if (buttonElement) {
            // Click the button and check if the click event is handled
            await user.click(buttonElement);
            expect(handleClick).toBeCalledTimes(1);
        }
    });
});

describe("Disabled Button", () => {
    test("Render disabled button", () => {
        render(<Button disabled />);
        const buttonElement = screen.getByRole("button");
        expect(buttonElement).toBeInTheDocument();
    });

    test("Disallowed click on disabled button", async () => {
        const user = userEvent.setup({
            pointerEventsCheck: PointerEventsCheckLevel.Never,
        });

        const handleClick = jest.fn();
        render(<Button disabled onClick={handleClick} />);
        const buttonElement = screen.getByRole("button");
        expect(buttonElement).not.toBeNull();
        if (buttonElement) {
            // Attempt to click the disabled button, no click event should be handled
            await user.click(buttonElement);
            expect(handleClick).toBeCalledTimes(0);
        }
    });
});
