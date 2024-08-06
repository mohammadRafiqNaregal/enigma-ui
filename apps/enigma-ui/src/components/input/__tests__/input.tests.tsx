import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { MailIcon } from "@assets/icons";
import { Input } from "../input";

const INPUT_TEXT = "Enter details";
const INPUT_LABEL_HELPER_TEXT = "Some text";

describe("Simple input", () => {
    test("Renders Simple Input", () => {
        const { container } = render(<Input placeholder={INPUT_TEXT} />);
        const inputElement = screen.queryByPlaceholderText(INPUT_TEXT);
        expect(inputElement).toBeInTheDocument();
        expect(
            container.getElementsByClassName("ant-input-affix-wrapper")
        ).toBeTruthy();
        expect(
            container.getElementsByClassName("ant-input-group-addon")
        ).toBeTruthy();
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

    test("Focus should go inside input on clicking label", async () => {
        const user = userEvent.setup();
        const handleChange = jest.fn();
        render(
            <Input
                placeholder={INPUT_TEXT}
                onChange={handleChange}
                label={INPUT_LABEL_HELPER_TEXT}
            />
        );
        const labelElement = screen.queryByText(INPUT_LABEL_HELPER_TEXT);
        expect(labelElement).toBeInTheDocument();
        const inputElement = screen.queryByPlaceholderText(
            INPUT_TEXT
        ) as HTMLInputElement;
        expect(inputElement).not.toBeNull();
        if (labelElement && inputElement) {
            fireEvent.click(labelElement);
            await user.keyboard("test");
            expect(inputElement.value).toBe("test");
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

describe("Input Sizes", () => {
    test("Renders medium Input", () => {
        render(<Input placeholder={INPUT_TEXT} size="medium" />);
        const inputElement = screen.queryByPlaceholderText(INPUT_TEXT);
        expect(inputElement).toBeInTheDocument();
    });
    test("Renders large Input", () => {
        render(<Input placeholder={INPUT_TEXT} size="large" />);
        const inputElement = screen.queryByPlaceholderText(INPUT_TEXT);
        expect(inputElement).toBeInTheDocument();
    });
    test("Renders input with a prefix", () => {
        render(
            <Input
                placeholder={INPUT_TEXT}
                size="large"
                prefix={<MailIcon />}
            />
        );
        const inputElement = screen.queryByPlaceholderText(INPUT_TEXT);
        expect(inputElement).toBeInTheDocument();
    });
});
