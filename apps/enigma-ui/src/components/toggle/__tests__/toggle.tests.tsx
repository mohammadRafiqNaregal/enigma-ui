import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import {
    PointerEventsCheckLevel,
    userEvent,
} from "@testing-library/user-event";
import { Toggle } from "../toggle";

describe("Simple toggle", () => {
    test("Renders simple toggle", () => {
        render(<Toggle />);
        const toggleElement = screen.getByRole("switch");
        expect(toggleElement).toBeInTheDocument();
    });

    test("allow enable", async () => {
        const handleChange = jest.fn();
        render(<Toggle onChange={handleChange} />);
        const toggleElement = screen.getByRole("switch");
        expect(toggleElement).not.toBeNull(); // Assertion to ensure toggleElement is not null
        if (toggleElement) {
            expect(toggleElement).not.toBeChecked();
            // click and check
            fireEvent.click(toggleElement);
            expect(toggleElement).toBeChecked();
            expect(handleChange).toBeCalledTimes(1);
        }
    });
});

describe("Disabled toggle", () => {
    test("render disabled toggle", () => {
        render(<Toggle disabled />);
        const toggleElement = screen.getByRole("switch");
        expect(toggleElement).toBeInTheDocument();
        expect(toggleElement).not.toBeChecked();
    });

    test("disallow check", async () => {
        // disable pointer-events: none check or else it throws error without running tests properly
        const user = userEvent.setup({
            pointerEventsCheck: PointerEventsCheckLevel.Never,
        });
        const handleChange = jest.fn();
        render(<Toggle disabled onChange={handleChange} />);
        const toggleElement = screen.getByRole("switch");
        expect(toggleElement).not.toBeNull(); // Assertion to ensure toggleElement is not null
        if (toggleElement) {
            expect(toggleElement).not.toBeChecked();
            // check: attempt 1
            await user.click(toggleElement);
            expect(toggleElement).not.toBeChecked();
            expect(handleChange).toBeCalledTimes(0);
        }
    });
});

describe("Initially checked toggle", () => {
    test("render toggle", () => {
        render(<Toggle defaultChecked />);
        const toggleElement = screen.getByRole("switch");
        expect(toggleElement).toBeInTheDocument();
        if (toggleElement) {
            expect(toggleElement).toBeChecked();
        }
    });

    test("test check", async () => {
        const user = userEvent.setup();

        const handleChange = jest.fn();
        render(<Toggle defaultChecked onChange={handleChange} />);
        const toggleElement = screen.getByRole("switch");
        expect(toggleElement).not.toBeNull(); // Assertion to ensure toggleElement is not null
        if (toggleElement) {
            expect(toggleElement).toBeChecked();
            await user.click(toggleElement);
            // fireEvent.click(toggleElement);
            expect(toggleElement).not.toBeChecked();
            expect(handleChange).toBeCalledTimes(1);
        }
    });
});
