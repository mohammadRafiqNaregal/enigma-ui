import React from "react";
import { render, screen } from "@testing-library/react";
import {
    PointerEventsCheckLevel,
    userEvent,
} from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { Checkbox } from "../checkbox";

describe("Simple checkbox", () => {
    test("Renders simple checkbox", () => {
        render(<Checkbox />);
        const checkboxElement = screen.queryByRole("checkbox");
        expect(checkboxElement).toBeInTheDocument();
    });

    test("Renders checkbox of large size", () => {
        render(<Checkbox size="large" />);
        const checkboxElement = screen.queryByRole("checkbox");
        expect(checkboxElement).toBeInTheDocument();
    });

    test("antd class should be present", () => {
        const { container } = render(<Checkbox size="large" />);
        const checkboxClass =
            container.getElementsByClassName("ant-checkbox-inner");
        expect(checkboxClass.length).toBe(1);
        expect(
            container.getElementsByClassName("ant-checkbox-input")
        ).toBeTruthy();
    });

    test("allow check", async () => {
        const user = userEvent.setup();

        const handleChange = jest.fn();
        render(<Checkbox onChange={handleChange} />);
        const checkboxElement =
            screen.queryByRole<HTMLInputElement>("checkbox");
        expect(checkboxElement).not.toBeNull(); // Assertion to ensure checkboxElement is not null
        if (checkboxElement) {
            // check
            await user.click(checkboxElement);
            expect(checkboxElement.checked).toBe(true);
            // uncheck
            await user.click(checkboxElement);
            expect(checkboxElement.checked).toBe(false);
            expect(handleChange).toBeCalledTimes(2);
        }
    });
});

describe("Disabled checkbox", () => {
    test("render disabled checkbox", () => {
        render(<Checkbox disabled />);
        const checkboxElement = screen.queryByRole("checkbox");
        expect(checkboxElement).toBeInTheDocument();
    });

    test("disallow check", async () => {
        // disable pointer-events: none check or else it throws error without running tests properly
        const user = userEvent.setup({
            pointerEventsCheck: PointerEventsCheckLevel.Never,
        });
        const handleChange = jest.fn();
        render(<Checkbox disabled onChange={handleChange} />);
        const checkboxElement =
            screen.queryByRole<HTMLInputElement>("checkbox");
        expect(checkboxElement).not.toBeNull(); // Assertion to ensure checkboxElement is not null
        if (checkboxElement) {
            // check: attempt 1
            await user.click(checkboxElement);
            expect(checkboxElement.checked).toBe(false);
            // check: attempt 2
            await user.click(checkboxElement);
            expect(checkboxElement.checked).toBe(false);
            expect(handleChange).toBeCalledTimes(0);
        }
    });
});

describe("Indeterminate checkbox", () => {
    test("render checkbox", async () => {
        render(<Checkbox indeterminate />);
        const checkboxElement = screen.queryByRole("checkbox");
        expect(checkboxElement).toBeInTheDocument();
        expect(checkboxElement?.getAttribute("aria-checked")).toBe("mixed");
    });

    test("test check", async () => {
        const user = userEvent.setup();

        const handleChange = jest.fn();
        render(<Checkbox indeterminate onChange={handleChange} />);
        const checkboxElement =
            screen.queryByRole<HTMLInputElement>("checkbox");
        expect(checkboxElement).not.toBeNull(); // Assertion to ensure checkboxElement is not null
        if (checkboxElement) {
            // check
            await user.click(checkboxElement);
            expect(checkboxElement.checked).toBe(true);
            // uncheck
            await user.click(checkboxElement);
            expect(checkboxElement.checked).toBe(false);
            expect(handleChange).toBeCalledTimes(2);
        }
    });
});

describe("Initially checked checkbox", () => {
    test("render checkbox", () => {
        render(<Checkbox defaultChecked />);
        const checkboxElement =
            screen.queryByRole<HTMLInputElement>("checkbox");
        expect(checkboxElement).toBeInTheDocument();
        expect(checkboxElement?.checked).toBe(true);
    });

    test("test check", async () => {
        const user = userEvent.setup();

        const handleChange = jest.fn();
        render(<Checkbox defaultChecked onChange={handleChange} />);
        const checkboxElement =
            screen.queryByRole<HTMLInputElement>("checkbox");
        expect(checkboxElement).not.toBeNull(); // Assertion to ensure checkboxElement is not null
        if (checkboxElement) {
            // uncheck
            await user.click(checkboxElement);
            expect(checkboxElement.checked).toBe(false);
            // check
            await user.click(checkboxElement);
            expect(checkboxElement.checked).toBe(true);
            expect(handleChange).toBeCalledTimes(2);
        }
    });
});
