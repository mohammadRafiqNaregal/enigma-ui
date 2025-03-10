import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { ThemeProvider } from "@providers/themeProvider";
import { TimePicker } from "../timePicker";

const TEST_ID = "time-picker";
const POPUP_CLASSNAME = "time-picker-popover";

describe("Simple TimePicker", () => {
    beforeEach(() => {
        render(
            <ThemeProvider>
                <TimePicker
                    data-testid={TEST_ID}
                    popupClassName={POPUP_CLASSNAME}
                />
            </ThemeProvider>
        );
    });

    test("renders TimePicker", async () => {
        const TimePickerElement = screen.getByTestId(TEST_ID);
        expect(TimePickerElement).toBeInTheDocument();
    });

    test("render timepicker dropdown", async () => {
        const TimePickerElement = screen.getByTestId(TEST_ID);
        fireEvent.click(TimePickerElement);
        await waitFor(() => {
            expect(
                document.getElementsByClassName(POPUP_CLASSNAME)[0]
            ).not.toHaveStyle({
                display: "none",
            });
        });
    });

    test("select a time from dropdown", async () => {
        const hour = "03";
        const TimePickerElement = screen.getByTestId(
            TEST_ID
        ) as HTMLInputElement;
        fireEvent.click(TimePickerElement);

        const cellElements = screen.getAllByText(hour);

        fireEvent.click(cellElements[0]);

        await waitFor(() => {
            expect(TimePickerElement.value.startsWith(hour)).toBeTruthy();
        });
    });
});

describe("Disabled Timepicker", () => {
    test("render disabled timepicker", async () => {
        const { container } = render(
            <ThemeProvider>
                <TimePicker
                    data-testid={TEST_ID}
                    disabled
                    popupClassName={POPUP_CLASSNAME}
                />
            </ThemeProvider>
        );
        const TimePickerElement = screen.getByTestId(
            TEST_ID
        ) as HTMLInputElement;
        await waitFor(() => {
            expect(TimePickerElement.disabled).toBeTruthy();
        });
        fireEvent.click(TimePickerElement);
        await waitFor(() => {
            const isPopupVisible =
                container.getElementsByClassName(POPUP_CLASSNAME).length > 0;
            expect(isPopupVisible).toBeFalsy();
        });
    });
});

describe("Timepicker time formats", () => {
    test("hh:mm a timepicker format", async () => {
        render(
            <ThemeProvider>
                <TimePicker data-testid={TEST_ID} format="hh:mm a" />
            </ThemeProvider>
        );
        const hour = "03";
        const formatRegex = new RegExp(/\d\d:\d\d (am|pm)/); // hh:mm a
        const TimePickerElement = screen.getByTestId(
            TEST_ID
        ) as HTMLInputElement;
        fireEvent.click(TimePickerElement);

        const cellElements = await screen.getAllByText(hour);

        fireEvent.click(cellElements[0]);

        await waitFor(() => {
            expect(formatRegex.test(TimePickerElement.value)).toBeTruthy();
        });
    });

    test("HH:mm:ss timepicker format", async () => {
        render(
            <ThemeProvider>
                <TimePicker data-testid={TEST_ID} format="HH:mm:ss" />
            </ThemeProvider>
        );
        const hour = "13";
        const formatRegex = new RegExp(/\d\d:\d\d:\d\d/); // HH:mm:ss
        const TimePickerElement = screen.getByTestId(
            TEST_ID
        ) as HTMLInputElement;
        fireEvent.click(TimePickerElement);

        const cellElements = await screen.getAllByText(hour);

        fireEvent.click(cellElements[0]);

        await waitFor(() => {
            expect(formatRegex.test(TimePickerElement.value)).toBeTruthy();
        });
    });
});

describe("Timepicker label and helper text", () => {
    test("Label and helper text", async () => {
        const testLabel = "Test label";
        const testHelperText = "Test helper text";

        render(
            <ThemeProvider>
                <TimePicker
                    data-testid={TEST_ID}
                    label={testLabel}
                    helperText={testHelperText}
                />
            </ThemeProvider>
        );

        await waitFor(() => {
            expect(screen.findByText(testLabel)).toBeTruthy();
            expect(screen.findByText(testHelperText)).toBeTruthy();
        });
    });
});
