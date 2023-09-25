import React from "react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { Input } from "../input";

describe("Simple input", () => {
    test("Renders Simple Input", () => {
        render(<Input placeholder="Enter details" />);
        const inputElement = screen.queryByPlaceholderText("Enter details");
        expect(inputElement).toBeInTheDocument();
    });

    test("type test", async () => {
        const user = userEvent.setup();
        const handleChange = jest.fn();
        render(<Input placeholder="Enter details" onChange={handleChange} />);
        const inputElement =
            screen.queryByPlaceholderText<HTMLInputElement>("Enter details");
        expect(inputElement).not.toBeNull(); // Assertion to ensure InputElement is not null
        if (inputElement) {
            await user.type(inputElement, "t");
            expect(inputElement.value).toBe("t");
            await user.type(inputElement, "e");
            expect(inputElement.value).toBe("te");
            await user.type(inputElement, "s");
            expect(inputElement.value).toBe("tes");
            await user.type(inputElement, "t");
            expect(inputElement.value).toBe("test");
            expect(handleChange).toBeCalledTimes(4);
        }
    });
});

describe("Disabled input", () => {
    test("render disabled input", () => {
        render(<Input placeholder="Enter details" disabled />);
        const inputElement = screen.queryByPlaceholderText("Enter details");
        expect(inputElement).toBeInTheDocument();
    });

    test("type test", async () => {
        const user = userEvent.setup();
        const handleChange = jest.fn();
        render(
            <Input
                placeholder="Enter details"
                onChange={handleChange}
                disabled
            />
        );
        const inputElement =
            screen.queryByPlaceholderText<HTMLInputElement>("Enter details");
        expect(inputElement).not.toBeNull(); // Assertion to ensure InputElement is not null
        if (inputElement) {
            await user.type(inputElement, "t");
            expect(inputElement.value).toBe("");
            await user.type(inputElement, "e");
            expect(inputElement.value).toBe("");
            expect(handleChange).toBeCalledTimes(0);
        }
    });
});
