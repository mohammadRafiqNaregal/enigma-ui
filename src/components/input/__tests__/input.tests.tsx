import React from "react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { Input } from "../input";

const INPUT_TEXT = "Enter details";
const INPUT_LABEL_HELPER_TEXT = "Some text";

describe("Simple input", () => {
    test("Renders Simple Input", () => {
        render(<Input placeholder={INPUT_TEXT} />);
        const inputElement = screen.queryByPlaceholderText(INPUT_TEXT);
        expect(inputElement).toBeInTheDocument();
    });

    test("Renders Simple Input with label", () => {
        render(
            <Input placeholder={INPUT_TEXT} label={INPUT_LABEL_HELPER_TEXT} />
        );
        expect(screen.queryByText(INPUT_LABEL_HELPER_TEXT)).toBeInTheDocument();
    });

    test("Renders Simple Input with helper text", () => {
        render(
            <Input
                placeholder={INPUT_TEXT}
                helperText={INPUT_LABEL_HELPER_TEXT}
            />
        );
        expect(screen.queryByText(INPUT_LABEL_HELPER_TEXT)).toBeInTheDocument();
    });

    test("type test", async () => {
        const user = userEvent.setup();
        const handleChange = jest.fn();
        render(<Input placeholder={INPUT_TEXT} onChange={handleChange} />);
        const inputElement =
            screen.queryByPlaceholderText<HTMLInputElement>(INPUT_TEXT);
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
        render(<Input placeholder={INPUT_TEXT} disabled />);
        const inputElement = screen.queryByPlaceholderText(INPUT_TEXT);
        expect(inputElement).toBeInTheDocument();
    });

    test("type test", async () => {
        const user = userEvent.setup();
        const handleChange = jest.fn();
        render(
            <Input placeholder={INPUT_TEXT} onChange={handleChange} disabled />
        );
        const inputElement =
            screen.queryByPlaceholderText<HTMLInputElement>(INPUT_TEXT);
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

describe("Required input", () => {
    test("render required input", () => {
        render(<Input required placeholder={INPUT_TEXT} disabled />);
        const inputElement = screen.queryByPlaceholderText(INPUT_TEXT);
        expect(inputElement).toBeInTheDocument();
        expect(inputElement).toBeRequired();
    });
});
