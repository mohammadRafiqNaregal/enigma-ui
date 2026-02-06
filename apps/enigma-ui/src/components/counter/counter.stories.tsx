import React, { useRef, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ThemeProvider } from "@providers/themeProvider";
import { Button } from "@components/button";
import { Counter } from "./counter";
import { CounterRef } from "./counter.types";

const meta: Meta<typeof Counter> = {
    title: "Components/Counter",
    component: Counter,
};

export default meta;
type Story = StoryObj<typeof Counter>;

const ResetCounterWidget = () => {
    const counterRef = useRef<CounterRef>({} as CounterRef);

    // access the handleCounterReset to reset the counter to default value
    const handleReset = () => {
        counterRef.current.handleCounterReset();
    };
    return (
        <>
            <Counter
                label="counter component"
                defaultValue={5}
                step={1}
                max={10}
                min={0}
                incrementButtonLabel="Increase Count by"
                decrementButtonLabel="Decrease Count by"
                editValueButtonLabel="Current value of counter:"
                onChange={() => {}}
                size="large"
                ref={counterRef}
            />
            <Button
                onClick={handleReset}
                style={{ marginTop: "20px" }}
                type="secondary"
            >
                Reset Button
            </Button>
        </>
    );
};

const CounterWithOnChangeHandler = () => {
    const [onChangeCounter, setOnChangeCounter] = useState(0);
    return (
        <>
            <div
                style={{
                    marginBottom: "20px",
                    maxWidth: "400px",
                    fontSize: "14px",
                }}
            >
                Outside of Counter Component:{" "}
                <span
                    style={{
                        border: "1px dotted black",
                        display: "inline-block",
                        minWidth: "20px",
                        textAlign: "center",
                    }}
                >
                    {onChangeCounter}
                </span>
            </div>
            <Counter
                label="counter component"
                defaultValue={0}
                step={1}
                max={10}
                min={0}
                incrementButtonLabel="Increase Count by"
                decrementButtonLabel="Decrease Count by"
                editValueButtonLabel="Current value of counter:"
                // onChangeHandler to watch over the count value
                onChange={(count) => {
                    setOnChangeCounter(count);
                }}
                size="large"
            />
        </>
    );
};

export const Primary: Story = {
    args: {
        label: "counter component",
        defaultValue: 0,
        step: 3,
        min: 0,
        max: 10,
        incrementButtonLabel: "Increase Count by",
        decrementButtonLabel: "Decrease Count by",
        editValueButtonLabel: "Current value of counter:",
        onChange: () => {},
        size: "large",
        iconSize: "small",
    },
    render: (args) => (
        <ThemeProvider>
            <Counter {...args} />
        </ThemeProvider>
    ),
};
export const ReadOnlyCounterInputField: Story = {
    args: {
        label: "counter component",
        defaultValue: 13,
        step: 2,
        min: 13,
        max: 39,
        incrementButtonLabel: "Increase Count by",
        decrementButtonLabel: "Decrease Count by",
        editValueButtonLabel: "Current value of counter:",
        onChange: () => {},
        size: "large",
        readOnlyInputField: true,
    },
    render: (args) => (
        <ThemeProvider>
            <Counter {...args} />
        </ThemeProvider>
    ),
};

export const ResetCounter: Story = {
    render: () => (
        <ThemeProvider>
            <ResetCounterWidget />
        </ThemeProvider>
    ),
};

export const OnChangeHandler: Story = {
    render: () => (
        <ThemeProvider>
            <CounterWithOnChangeHandler />
        </ThemeProvider>
    ),
};
