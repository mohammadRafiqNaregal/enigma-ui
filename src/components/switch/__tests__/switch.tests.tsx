import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import {
    PointerEventsCheckLevel,
    userEvent,
} from "@testing-library/user-event";
import { Switch } from "../switch";

describe("Simple switch", () => {
    test("Renders simple switch", () => {
        render(<Switch />);
        const switchElement = screen.getByRole("switch");
        expect(switchElement).toBeInTheDocument();
    });

    test("allow enable", async () => {
        const handleChange = jest.fn();
        render(<Switch onChange={handleChange} />);
        const switchElement = screen.getByRole("switch");
        expect(switchElement).not.toBeNull(); // Assertion to ensure switchElement is not null
        if (switchElement) {
            expect(switchElement).not.toBeChecked();
            // click and check
            fireEvent.click(switchElement);
            expect(switchElement).toBeChecked();
            expect(handleChange).toBeCalledTimes(1);
        }
    });
});

describe("Disabled switch", () => {
    test("render disabled switch", () => {
        render(<Switch disabled />);
        const switchElement = screen.getByRole("switch");
        expect(switchElement).toBeInTheDocument();
        expect(switchElement).not.toBeChecked();
    });

    test("disallow check", async () => {
        // disable pointer-events: none check or else it throws error without running tests properly
        const user = userEvent.setup({
            pointerEventsCheck: PointerEventsCheckLevel.Never,
        });
        const handleChange = jest.fn();
        render(<Switch disabled onChange={handleChange} />);
        const switchElement = screen.getByRole("switch");
        expect(switchElement).not.toBeNull(); // Assertion to ensure switchElement is not null
        if (switchElement) {
            expect(switchElement).not.toBeChecked();
            // check: attempt 1
            await user.click(switchElement);
            expect(switchElement).not.toBeChecked();
            expect(handleChange).toBeCalledTimes(0);
        }
    });
});

describe("Initially checked switch", () => {
    test("render switch", () => {
        render(<Switch defaultChecked />);
        const switchElement = screen.getByRole("switch");
        expect(switchElement).toBeInTheDocument();
        if (switchElement) {
            expect(switchElement).toBeChecked();
        }
    });

    test("test check", async () => {
        const user = userEvent.setup();

        const handleChange = jest.fn();
        render(<Switch defaultChecked onChange={handleChange} />);
        const switchElement = screen.getByRole("switch");
        expect(switchElement).not.toBeNull(); // Assertion to ensure switchElement is not null
        if (switchElement) {
            expect(switchElement).toBeChecked();
            await user.click(switchElement);
            // fireEvent.click(switchElement);
            expect(switchElement).not.toBeChecked();
            expect(handleChange).toBeCalledTimes(1);
        }
    });
});
