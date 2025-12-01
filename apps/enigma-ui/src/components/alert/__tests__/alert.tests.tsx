import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { ThemeProvider } from "@providers/themeProvider";
import { Button } from "@components/button";
import { Alert } from "../alert";

const TEST_MESSAGE = "This is a test message";
const TEST_DESCRIPTION = "This is a test description.";
const ALERT_ID = "alert-actions";

const renderAlert = (props = {}) => {
    return render(
        <ThemeProvider>
            <Alert message={TEST_MESSAGE} {...props} />
        </ThemeProvider>
    );
};

describe("Alert Component", () => {
    // Test for different alert types
    const alertTypes = [
        "success",
        "primary",
        "neutral",
        "warning",
        "error",
    ] as const;

    alertTypes.forEach((type) => {
        test(`renders a ${type} alert correctly`, () => {
            renderAlert({ type, description: TEST_DESCRIPTION });
            expect(screen.getByRole("alert")).toBeInTheDocument();
            expect(screen.getByText(TEST_MESSAGE)).toBeInTheDocument();
            expect(screen.getByText(TEST_DESCRIPTION)).toBeInTheDocument();
        });
    });

    // Test for closable functionality
    test("should be closable by default and disappear on click", () => {
        renderAlert();
        const alertElement = screen.getByRole("alert");
        expect(alertElement).toBeInTheDocument();

        const closeButton = screen.getByRole("button", { name: /close/i });
        fireEvent.click(closeButton);

        expect(alertElement).not.toBeInTheDocument();
    });

    test("should not render a close button when closable is false", () => {
        renderAlert({ closable: false });
        const closeButton = screen.queryByRole("button", { name: /close/i });
        expect(closeButton).not.toBeInTheDocument();
    });

    // Test for conditional rendering of description
    test("should render without a description if none is provided", () => {
        renderAlert();
        expect(screen.getByText(TEST_MESSAGE)).toBeInTheDocument();
        expect(screen.queryByText(TEST_DESCRIPTION)).not.toBeInTheDocument();
    });

    // Test for action buttons
    test("should render primary and secondary actions when provided", () => {
        const handlePrimaryClick = jest.fn();
        const handleSecondaryClick = jest.fn();

        renderAlert({
            primaryAction: (
                <Button onClick={handlePrimaryClick}>Primary</Button>
            ),
            secondaryAction: (
                <Button onClick={handleSecondaryClick}>Secondary</Button>
            ),
            id: ALERT_ID,
        });

        const primaryButton = screen.getByRole("button", { name: /primary/i });
        const secondaryButton = screen.getByRole("button", {
            name: /secondary/i,
        });

        expect(primaryButton).toBeInTheDocument();
        expect(secondaryButton).toBeInTheDocument();

        fireEvent.click(primaryButton);
        expect(handlePrimaryClick).toHaveBeenCalledTimes(1);

        fireEvent.click(secondaryButton);
        expect(handleSecondaryClick).toHaveBeenCalledTimes(1);

        expect(screen.getByTestId(ALERT_ID)).toBeInTheDocument();
    });

    test("should not render an actions container if no actions are provided", () => {
        const { queryByTestId } = renderAlert({ id: ALERT_ID });
        const actionsContainer = queryByTestId(ALERT_ID);
        expect(actionsContainer).not.toBeInTheDocument();
    });
});
