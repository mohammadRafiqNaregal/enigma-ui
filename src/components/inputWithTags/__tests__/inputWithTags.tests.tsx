import React from "react";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { SizeType } from "antd/es/config-provider/SizeContext";
import { Size } from "@type/sizing";
import { InputWithTags } from "../inputWithTags";

const INPUT_TEXT = "Enter details";
const INPUT_LABEL_HELPER_TEXT = "Some text";
const TAGS = ["Summer", "Winter"];

const inputs: Array<{ size: SizeType }> = [
    { size: "small" },
    { size: "middle" },
    { size: "large" },
];

describe("Simple input", () => {
    test("Renders Simple InputWithTags", () => {
        render(<InputWithTags placeholder={INPUT_TEXT} />);
        const inputElement = screen.queryByPlaceholderText(INPUT_TEXT);
        expect(inputElement).toBeInTheDocument();
    });

    test("Renders Simple InputWithTags with label", () => {
        render(
            <InputWithTags
                placeholder={INPUT_TEXT}
                label={INPUT_LABEL_HELPER_TEXT}
            />
        );
        expect(screen.queryByText(INPUT_LABEL_HELPER_TEXT)).toBeInTheDocument();
    });

    test("Renders Simple InputWithTags with helper text", () => {
        render(
            <InputWithTags
                placeholder={INPUT_TEXT}
                helperText={INPUT_LABEL_HELPER_TEXT}
            />
        );
        expect(screen.queryByText(INPUT_LABEL_HELPER_TEXT)).toBeInTheDocument();
    });

    test("Focus should go inside input on clicking label", async () => {
        const user = userEvent.setup();
        const handleChange = jest.fn();
        render(
            <InputWithTags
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
            await user.type(inputElement, "Spring{enter}");
            expect(screen.queryByText("Spring")).toBeInTheDocument();
        }
    });
});

describe("Disabled input", () => {
    test("render disabled input", () => {
        render(<InputWithTags placeholder={INPUT_TEXT} disabled />);
        const inputElement = screen.queryByPlaceholderText(INPUT_TEXT);
        expect(inputElement).toBeInTheDocument();
    });
});

describe("InputWithTags with values", () => {
    test("render inputs with values", async () => {
        render(<InputWithTags tags={TAGS} />);

        expect(screen.queryByText("Summer")).toBeInTheDocument();
        expect(screen.queryByText("Winter")).toBeInTheDocument();
    });

    test("render inputs with tag with different status", async () => {
        render(
            <InputWithTags
                status="error"
                placeholder={INPUT_TEXT}
                tags={TAGS}
            />
        );

        const inputElement = screen.queryByPlaceholderText(INPUT_TEXT);
        expect(inputElement).toBeInTheDocument();
    });

    test.each(inputs)(
        `render inputs with tag of different size`,
        async ({ size }) => {
            render(
                <InputWithTags
                    size={size}
                    placeholder={INPUT_TEXT}
                    tags={TAGS}
                />
            );
            waitFor(() => {
                const inputElement = screen.queryByPlaceholderText(INPUT_TEXT);
                if (inputElement) {
                    const parentStyle = window.getComputedStyle(
                        inputElement.closest("div") as Element
                    );
                    let radius = "4px";
                    if (size === Size.small) radius = "4px";
                    if (size === Size.middle) radius = "8px";
                    if (size === Size.large) radius = "12px";

                    expect(parentStyle.borderRadius).toBe(radius);
                }
            });
        }
    );
});

describe("InputWithTags with event callbacks", () => {
    test("onChange should trigger if enter is pressed", async () => {
        const user = userEvent.setup();
        const handleChange = jest.fn();
        render(
            <InputWithTags
                status="error"
                placeholder={INPUT_TEXT}
                tags={TAGS}
                onChange={handleChange}
            />
        );

        const inputElement = screen.queryByPlaceholderText(INPUT_TEXT);
        if (inputElement) {
            await user.type(inputElement, "Spring{enter}");

            expect(screen.queryByText("Spring")).toBeInTheDocument();
            expect(handleChange).toBeCalledTimes(1);
        }
    });

    test("onChange should trigger if backspace is pressed", async () => {
        const user = userEvent.setup();
        const handleChange = jest.fn();
        const handleTagRemove = jest.fn();
        render(
            <InputWithTags
                status="error"
                placeholder={INPUT_TEXT}
                tags={TAGS}
                onChange={handleChange}
                onTagRemove={handleTagRemove}
            />
        );

        const inputElement = screen.queryByPlaceholderText(INPUT_TEXT);
        if (inputElement) {
            await user.type(inputElement, "{backspace}");

            expect(screen.queryByText("Winter")).not.toBeInTheDocument();
            expect(handleChange).toBeCalledTimes(1);
            expect(handleTagRemove).toBeCalledTimes(1);
        }
    });

    test("onRemove should trigger if backspace is pressed", async () => {
        const user = userEvent.setup();
        const handleRemove = jest.fn();
        const handleTagRemove = jest.fn();
        render(
            <InputWithTags
                status="error"
                placeholder={INPUT_TEXT}
                tags={["Summer"]}
                onChange={handleRemove}
                onTagRemove={handleTagRemove}
            />
        );

        const tag = screen.queryByRole("img");
        if (tag) {
            await user.click(tag);
            expect(screen.queryByText("Summer")).not.toBeInTheDocument();
            expect(handleRemove).toBeCalledTimes(1);
            expect(handleTagRemove).toBeCalledTimes(1);
        }
    });
});

describe("Required input", () => {
    test("It should render as required", () => {
        render(<InputWithTags required placeholder={INPUT_TEXT} />);
        const inputElement = screen.queryByPlaceholderText(INPUT_TEXT);
        expect(inputElement).toBeInTheDocument();
        expect(inputElement).toBeRequired();
    });
});
