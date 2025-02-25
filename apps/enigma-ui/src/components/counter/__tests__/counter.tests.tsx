import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "@providers/themeProvider";
import { Counter } from "../counter";

describe("Counter Component", () => {
    test("renders counter with default values", () => {
        render(
            <ThemeProvider>
                <Counter data-testid="counter" />
            </ThemeProvider>
        );

        const CounterElement = screen.getByLabelText(
            "Current value of counter 0"
        );
        const incrementBtn = screen.getByLabelText("Increase Count by 1");
        const decrementBtn = screen.getByLabelText("Decrease Count by 1");
        expect(CounterElement).toBeInTheDocument();
        expect(incrementBtn).toBeInTheDocument();
        expect(decrementBtn).toBeInTheDocument();
    });

    test("simulates increment, decrement and input field change", async () => {
        const user = userEvent.setup();
        render(
            <ThemeProvider>
                <Counter
                    data-testid="counter-2"
                    step={1}
                    min={2}
                    max={22}
                    defaultValue={2}
                    incrementButtonLabel="count increased by "
                    decrementButtonLabel="count decreased by "
                    editValueButtonLabel="count value "
                />
            </ThemeProvider>
        );

        const incrementBtn = screen.getByLabelText("count increased by 1");
        const decrementBtn = screen.getByLabelText("count decreased by 1");
        const inputField = screen.getByLabelText("count value 2");

        // Simulate the increment action
        await user.click(incrementBtn);
        await user.click(incrementBtn);
        const counterInputFieldValuePostIncrement =
            screen.getByLabelText("count value 4");
        expect(counterInputFieldValuePostIncrement).toBeInTheDocument();

        // Simulate the decrement action
        await user.click(decrementBtn);
        await user.click(decrementBtn);
        const counterInputFieldValuePostDecrement =
            screen.getByLabelText("count value 2");
        expect(counterInputFieldValuePostDecrement).toBeInTheDocument();

        // Simulate the entering value using input field
        await userEvent.clear(inputField);
        await userEvent.type(inputField, "7");
        expect(inputField).toHaveValue("7");
        const counterInputFieldValuePostInputInc =
            screen.getByLabelText("count value 7");
        expect(counterInputFieldValuePostInputInc).toBeInTheDocument();
    });
});
