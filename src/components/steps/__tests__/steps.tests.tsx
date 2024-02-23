import React from "react";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@providers/themeProvider";
import { mockBrowserWindow } from "@src/utils/testUtils";
import { Steps } from "../steps";

mockBrowserWindow();

const dummyItems = [
    {
        title: "Objective",
    },
    {
        title: "Campaign Setup",
    },
    {
        title: "Targeting",
    },
    {
        title: "Build Experience",
    },
    {
        title: "Review & Publish",
    },
];

const mapIconsWithClassNames = {
    FINISHED: "icon-finish",
    IN_PROCESS: "icon-process",
    WAIT: "icon-wait",
};

test("renders Steps with dummyItems", () => {
    render(
        <ThemeProvider>
            <Steps data-testid="steps" items={dummyItems} current={2} />
        </ThemeProvider>
    );
    const StepsElement = screen.getByTestId("steps");
    expect(StepsElement).toBeInTheDocument();
    dummyItems.forEach((step) => {
        const contentElement = screen.getByText(step.title);
        expect(contentElement).toBeInTheDocument();
    });
});

test("renders Steps with progress Icons", () => {
    render(
        <ThemeProvider>
            <Steps
                data-testid="steps"
                items={dummyItems}
                current={0}
                showProgressIcon={true}
            />
        </ThemeProvider>
    );
    const StepsElement = screen.getByTestId("steps");
    expect(StepsElement).toBeInTheDocument();
    dummyItems.forEach((step, idx) => {
        const contentElement = screen.getByText(step.title);
        expect(contentElement).toBeInTheDocument();
        const stepIconNumberElement = screen.queryByText(idx + 1);
        expect(stepIconNumberElement).not.toBeInTheDocument();
    });
});

test("render Steps with correct current step", () => {
    const currentStep = 2;
    const { container } = render(
        <ThemeProvider>
            <Steps
                data-testid="steps"
                items={dummyItems}
                current={currentStep}
            />
        </ThemeProvider>
    );
    const StepsElement = screen.getByTestId("steps");
    expect(StepsElement).toBeInTheDocument();
    const contentElement = screen.getByText(dummyItems[currentStep].title);
    expect(contentElement).toBeInTheDocument();
    const stepsProgressItemClass = container.getElementsByClassName(
        mapIconsWithClassNames.IN_PROCESS
    );
    expect(stepsProgressItemClass.length).toBe(1);
    expect(stepsProgressItemClass[0].contains(contentElement));
});
