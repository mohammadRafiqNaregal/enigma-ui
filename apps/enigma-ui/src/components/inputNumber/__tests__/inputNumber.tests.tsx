import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { InputNumber } from "../inputNumber";

const PLACEHOLDER = "placeholder";
const INPUT_LABEL_HELPER_TEXT = "Some text";

describe("Default InputNumber", () => {
    test("It should render", () => {
        render(<InputNumber placeholder={PLACEHOLDER} />);
        const inputElement = screen.queryByPlaceholderText(PLACEHOLDER);
        expect(inputElement).toBeInTheDocument();
    });

    test("verify that the antd classes are present", () => {
        const { container } = render(<InputNumber placeholder={PLACEHOLDER} />);
        const inputElement = screen.queryByPlaceholderText(PLACEHOLDER);
        expect(inputElement).toBeInTheDocument();
        expect(
            container.getElementsByClassName("ant-input-number")
        ).toBeTruthy();
        expect(
            container.getElementsByClassName("ant-input-number-group-addon")
        ).toBeTruthy();
    });

    test("It should render with default value", () => {
        render(<InputNumber defaultValue={100} />);
        const inputElement = screen.getByDisplayValue(100);
        expect(inputElement).toBeInTheDocument();
    });

    test("It should be able to take input", async () => {
        const user = userEvent.setup();
        const handleChange = jest.fn();
        render(<InputNumber defaultValue={1} onChange={handleChange} />);
        const inputElement = screen.getByDisplayValue<HTMLInputElement>(1);
        expect(inputElement).not.toBeNull();
        if (inputElement) {
            await user.type(inputElement, "2");
            expect(inputElement.value).toBe("12");
            await user.type(inputElement, "3");
            expect(inputElement.value).toBe("123");
            expect(handleChange).toBeCalledTimes(2);
        }
    });

    test("It should not be able to take non numeric input", async () => {
        const user = userEvent.setup();
        const handleChange = jest.fn();
        render(<InputNumber defaultValue={1} onChange={handleChange} />);
        const inputElement = screen.getByDisplayValue<HTMLInputElement>(1);
        expect(inputElement).not.toBeNull();
        if (inputElement) {
            await user.type(inputElement, "abc");
            expect(handleChange).not.toHaveBeenCalled();
        }
    });

    test("Focus should go inside input on clicking label", async () => {
        const user = userEvent.setup();
        const handleChange = jest.fn();
        render(
            <InputNumber
                placeholder={PLACEHOLDER}
                onChange={handleChange}
                label={INPUT_LABEL_HELPER_TEXT}
            />
        );
        const labelElement = screen.queryByText(INPUT_LABEL_HELPER_TEXT);
        expect(labelElement).toBeInTheDocument();
        const inputElement = screen.queryByPlaceholderText(
            PLACEHOLDER
        ) as HTMLInputElement;
        expect(inputElement).not.toBeNull();
        if (labelElement && inputElement) {
            fireEvent.click(labelElement);
            await user.keyboard("100");
            expect(inputElement.value).toBe("100");
        }
    });
});

describe("InputNumber with helper text and label", () => {
    test("It should have a label", () => {
        render(<InputNumber defaultValue={100} label="Age" />);
        const inputElement = screen.getByText("Age");
        expect(inputElement).toBeInTheDocument();
    });

    test("It should have a helper text", () => {
        render(<InputNumber defaultValue={100} helperText="Enter here" />);
        const inputElement = screen.getByText("Enter here");
        expect(inputElement).toBeInTheDocument();
    });
});

describe("InputNumber with custom format", () => {
    test("It should have a %", async () => {
        const user = userEvent.setup();
        const handleChange = jest.fn();
        render(
            <InputNumber
                placeholder="input"
                defaultValue={4}
                onChange={handleChange}
                formatter={(value) => `${value}%`}
                parser={(value) => value!.replace("%", "")}
            />
        );
        const inputElement =
            screen.queryByPlaceholderText<HTMLInputElement>("input");
        expect(inputElement?.value).toContain("%");
        if (inputElement) {
            await user.type(inputElement, "3");
            expect(inputElement.value).toBe("43%");
        }
    });
});

describe("Required input", () => {
    test("It should render as required", () => {
        render(<InputNumber required placeholder={PLACEHOLDER} />);
        const inputElement = screen.queryByPlaceholderText(PLACEHOLDER);
        expect(inputElement).toBeInTheDocument();
        expect(inputElement).toBeRequired();
    });
});
