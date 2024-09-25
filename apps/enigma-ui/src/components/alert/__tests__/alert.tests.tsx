import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { ThemeProvider } from "@providers/themeProvider";
import { Button } from "@components/button";
import { Alert } from "../alert";

const TEST_MESSAGE = "test_message";
const TEST_DESCRIPTION = "test_description";

const Action = ({ onClick }) => {
    return (
        <>
            <Button
                size="medium"
                type="primary"
                data-testid="primary-button"
                onClick={onClick}
            >
                Learn More
            </Button>
            <Button
                size="medium"
                type="secondary"
                iconPosition="end"
                data-testid="primary-button"
                onClick={onClick}
            >
                View Changes
            </Button>
        </>
    );
};

Action.propTypes = {
    onClick: () => {},
};

const renderAlert = (props = {}) => {
    return render(
        <ThemeProvider>
            <Alert
                data-testid="alert"
                message={TEST_MESSAGE}
                description={TEST_DESCRIPTION}
                {...props}
            />
        </ThemeProvider>
    );
};

describe("Alert variants", () => {
    const alertTypes = ["success", "info", "warning", "error"] as const;
    alertTypes.forEach((type) => {
        test(`renders ${type} Alert`, () => {
            renderAlert({ type });
            const alertElement = screen.getByTestId("alert");
            expect(alertElement).toBeInTheDocument();

            // Additional checks for message and description
            expect(screen.getByText(TEST_MESSAGE)).toBeInTheDocument();
            expect(screen.getByText(TEST_DESCRIPTION)).toBeInTheDocument();
        });
    });
});

test("renders Alert with action Placement Buttons on right", () => {
    renderAlert({ actionPlacement: "right" });
    const alertElement = screen.getByTestId("alert");
    expect(alertElement).toBeInTheDocument();
});

test("renders Alert with action buttons", () => {
    const onClickHandler = jest.fn();
    renderAlert({ action: <Action onClick={onClickHandler} /> });
    const alertElement = screen.getByTestId("alert");
    expect(alertElement).toBeInTheDocument();
    expect(screen.getAllByTestId("primary-button").length).toBe(2);
    const learnMoreButton = screen.getByRole("button", {
        name: "Learn More",
    });
    expect(learnMoreButton).toBeInTheDocument();
    fireEvent.click(learnMoreButton);
    expect(onClickHandler).toHaveBeenCalled();
    const viewChangesButton = screen.getByRole("button", {
        name: "View Changes",
    });
    expect(viewChangesButton).toBeInTheDocument();
    fireEvent.click(viewChangesButton);
    expect(onClickHandler).toHaveBeenCalled();
});

test("Alert should close on Clicking Cross button", () => {
    renderAlert();
    const alertElement = screen.getByTestId("alert");
    expect(alertElement).toBeInTheDocument();
    const crossButton = screen.getByRole("button", {
        name: "close",
    });
    expect(crossButton).toBeInTheDocument();
    fireEvent.click(crossButton);
    expect(alertElement).not.toBeInTheDocument();
});
