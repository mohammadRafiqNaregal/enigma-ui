import React from "react";
import { render, screen } from "@testing-library/react";
import {
    PointerEventsCheckLevel,
    userEvent,
} from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { Radio } from "../radio";

const options = ["Apple", "Banana", "Cherry"];
describe("Simple radio", () => {
    test("Renders simple radio", () => {
        render(<Radio />);
        const radioElement = screen.queryByRole("radio");
        expect(radioElement).toBeInTheDocument();
    });

    test("Renders radio of large size", () => {
        render(<Radio size="large" />);
        const radioElement = screen.queryByRole("radio");
        expect(radioElement).toBeInTheDocument();
    });

    test("antd class should be present", () => {
        const { container } = render(<Radio />);
        const radioClass = container.getElementsByClassName("ant-radio-inner");
        expect(radioClass.length).toBe(1);
        expect(
            container.getElementsByClassName("ant-radio-input")
        ).toBeTruthy();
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
describe("Radio Group", () => {
    test("renders RadioApplication with Simple Radio Group", () => {
        const { container } = render(<Radio.Group options={options} />);
        const RadioGroupClass =
            container.getElementsByClassName("ant-radio-group");
        expect(RadioGroupClass.length).toBe(1);
    });

    test("renders RadioApplication with Button Type Radio Group", () => {
        const { container } = render(
            <Radio.Group optionType="button" options={options} />
        );
        const RadioGroupElementsClass = container.getElementsByClassName(
            "ant-radio-button-input"
        );
        expect(RadioGroupElementsClass.length).toBe(options.length);
    });

    test("renders RadioApplication with Button Type Solid Radio Group", () => {
        const { container } = render(
            <Radio.Group
                options={options}
                optionType="button"
                buttonStyle="solid"
            />
        );
        const RadioGroupClass = container.getElementsByClassName(
            "ant-radio-group-solid"
        );
        expect(RadioGroupClass.length).toBe(1);
    });

    test("handles change in Simple Radio Group", async () => {
        const user = userEvent.setup();
        const handleChange = jest.fn();
        render(<Radio.Group options={options} onChange={handleChange} />);
        const radioElements = screen.getAllByRole<HTMLInputElement>("radio");
        if (radioElements) {
            const firstOption = radioElements[0];
            const secondOption = radioElements[1];
            await user.click(firstOption);
            expect(firstOption.checked).toBe(true);
            expect(secondOption.checked).toBe(false);
            await user.click(secondOption);
            expect(firstOption.checked).toBe(false);
            expect(secondOption.checked).toBe(true);
        }
    });

    test("renders Radio Group with Disabled state", () => {
        const { container } = render(
            <Radio.Group disabled options={options} />
        );
        const RadioGroupClass = container.getElementsByClassName(
            "ant-radio-wrapper-disabled"
        );
        expect(RadioGroupClass.length).toBe(options.length);
    });
});
