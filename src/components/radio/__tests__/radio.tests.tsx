import React from "react";
import { render, screen } from "@testing-library/react";
import {
    PointerEventsCheckLevel,
    userEvent,
} from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { Radio } from "../radio";

describe("Simple radio", () => {
    test("Renders simple radio", () => {
        render(<Radio />);
        const radioElement = screen.queryByRole("radio");
        expect(radioElement).toBeInTheDocument();
    });

    test("allow check", async () => {
        const user = userEvent.setup();

        const handleChange = jest.fn();
        render(<Radio onChange={handleChange} />);
        const radioElement = screen.queryByRole<HTMLInputElement>("radio");
        expect(radioElement).not.toBeNull(); // Assertion to ensure radioElement is not null
        if (radioElement) {
            expect(radioElement.checked).toBe(false);
            // click and check
            await user.click(radioElement);
            expect(radioElement.checked).toBe(true);
            expect(handleChange).toBeCalledTimes(1);
        }
    });
});

describe("Disabled radio", () => {
    test("render disabled radio", () => {
        render(<Radio disabled />);
        const radioElement = screen.queryByRole("radio");
        expect(radioElement).toBeInTheDocument();
    });

    test("disallow check", async () => {
        // disable pointer-events: none check or else it throws error without running tests properly
        const user = userEvent.setup({
            pointerEventsCheck: PointerEventsCheckLevel.Never,
        });
        const handleChange = jest.fn();
        render(<Radio disabled onChange={handleChange} />);
        const radioElement = screen.queryByRole<HTMLInputElement>("radio");
        expect(radioElement).not.toBeNull(); // Assertion to ensure radioElement is not null
        if (radioElement) {
            expect(radioElement.checked).toBe(false);
            // check: attempt 1
            await user.click(radioElement);
            expect(radioElement.checked).toBe(false);
            expect(handleChange).toBeCalledTimes(0);
        }
    });
});

describe("Initially checked radio", () => {
    test("render radio", () => {
        render(<Radio defaultChecked />);
        const radioElement = screen.queryByRole<HTMLInputElement>("radio");
        expect(radioElement).toBeInTheDocument();
        expect(radioElement?.checked).toBe(true);
    });

    test("test check", async () => {
        const user = userEvent.setup();

        const handleChange = jest.fn();
        render(<Radio defaultChecked onChange={handleChange} />);
        const radioElement = screen.queryByRole<HTMLInputElement>("radio");
        expect(radioElement).not.toBeNull(); // Assertion to ensure radioElement is not null
        if (radioElement) {
            expect(radioElement.checked).toBe(true);
            // uncheck - checkbox cannot be unchecked so it remains true, and handler never gets called
            await user.click(radioElement);
            expect(radioElement.checked).toBe(true);
            expect(handleChange).toBeCalledTimes(0);
        }
    });
});
