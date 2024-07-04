import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import dayjs, { extend as extendDayjs } from "dayjs";
import weekOfYear from "dayjs/plugin/weekOfYear";
import { ThemeProvider } from "@providers/themeProvider";
import { DatePicker } from "../datePicker";

extendDayjs(weekOfYear);

const TEST_ID = "date-picker";
const POPUP_CLASSNAME = "date-picker-popover";
const DATE_PICKER_LABEL = "DATE_PICKER_LABEL";
const DATE_PICKER_HELPER_TEXT = "DATE_PICKER_HELPER_TEXT";

describe("Simple DatePicker", () => {
    let page: Element;

    beforeEach(() => {
        const { container } = render(
            <ThemeProvider>
                <DatePicker
                    data-testid={TEST_ID}
                    popupClassName={POPUP_CLASSNAME}
                    format="DD-MM-YYYY"
                    label={DATE_PICKER_LABEL}
                    helperText={DATE_PICKER_HELPER_TEXT}
                />
            </ThemeProvider>
        );
        page = container;
    });

    test("renders DatePicker", async () => {
        const DatePickerElement = screen.getByTestId(TEST_ID);
        expect(DatePickerElement).toBeInTheDocument();
        expect(screen.queryByText(DATE_PICKER_LABEL)).toBeInTheDocument();
        expect(screen.queryByText(DATE_PICKER_HELPER_TEXT)).toBeInTheDocument();
    });

    test("render DatePicker dropdown", async () => {
        const DatePickerElement = screen.getByTestId(TEST_ID);
        fireEvent.click(DatePickerElement);
        waitFor(() => {
            const isPopupVisible =
                page.getElementsByClassName(POPUP_CLASSNAME).length > 0;
            expect(isPopupVisible).toBeTruthy();
        });
    });

    test("select a date from dropdown", async () => {
        const date = "12";
        const DatePickerElement = screen.getByTestId(
            TEST_ID
        ) as HTMLInputElement;
        fireEvent.click(DatePickerElement);

        const cellElements = await screen.findAllByText(date);

        fireEvent.click(cellElements[0]);

        await waitFor(() => {
            expect(DatePickerElement.value.startsWith(date)).toBeTruthy();
        });
    });
});

describe("Disabled DatePicker", () => {
    test("render disabled DatePicker", async () => {
        const { container } = render(
            <ThemeProvider>
                <DatePicker
                    data-testid={TEST_ID}
                    disabled
                    popupClassName={POPUP_CLASSNAME}
                />
            </ThemeProvider>
        );
        const DatePickerElement = screen.getByTestId(
            TEST_ID
        ) as HTMLInputElement;
        await waitFor(() => {
            expect(DatePickerElement.disabled).toBeTruthy();
        });

        fireEvent.click(DatePickerElement);

        await waitFor(() => {
            const isPopupVisible =
                container.getElementsByClassName(POPUP_CLASSNAME).length > 0;
            expect(isPopupVisible).toBeFalsy();
        });
    });
});

describe("DatePicker date formats", () => {
    test("DD/MM/YY DatePicker", async () => {
        const date = "12";
        const formatRegex = new RegExp(/\d\d\/\d\d\/\d\d/); // DD/MM/YY

        render(
            <ThemeProvider>
                <DatePicker data-testid={TEST_ID} format="DD/MM/YY" />
            </ThemeProvider>
        );

        const DatePickerElement = screen.getByTestId(
            TEST_ID
        ) as HTMLInputElement;
        fireEvent.click(DatePickerElement);

        const cellElements = await screen.findAllByText(date);

        fireEvent.click(cellElements[0]);

        await waitFor(() => {
            expect(formatRegex.test(DatePickerElement.value)).toBeTruthy();
        });
    });

    test("DatePicker with time", async () => {
        const date = "12";
        const formatRegex = new RegExp(/\d\d\/\d\d\/\d\d\s\d\d:\d\d:\d\d/); // DD/MM/YY hh:mm:ss

        render(
            <ThemeProvider>
                <DatePicker
                    data-testid={TEST_ID}
                    format="DD/MM/YY hh:mm:ss"
                    showTime
                />
            </ThemeProvider>
        );
        const DatePickerElement = screen.getByTestId(
            TEST_ID
        ) as HTMLInputElement;
        fireEvent.click(DatePickerElement);

        const cellElements = await screen.findAllByText(date);

        fireEvent.click(cellElements[0]);

        await waitFor(() => {
            expect(formatRegex.test(DatePickerElement.value)).toBeTruthy();
        });
    });
});

describe("DatePicker Types", () => {
    test("DatePicker[picker=week]", async () => {
        const week = dayjs().week();
        const formatRegex = new RegExp(/\d{4}-\d\d?[a-z]{2}/); // YYYY-week
        render(
            <ThemeProvider>
                <DatePicker data-testid={TEST_ID} picker="week" />
            </ThemeProvider>
        );
        const DatePickerElement = screen.getByTestId(
            TEST_ID
        ) as HTMLInputElement;
        fireEvent.click(DatePickerElement);

        const cellElements = await screen.findAllByText(week);

        fireEvent.click(cellElements[0]);

        await waitFor(() => {
            expect(formatRegex.test(DatePickerElement.value)).toBeTruthy();
        });
    });

    test("DatePicker[picker=month]", async () => {
        const month = "Jan";
        const formatRegex = new RegExp(/\d{4}-\d{2}/); // YYYY-MM
        render(
            <ThemeProvider>
                <DatePicker data-testid={TEST_ID} picker="month" />
            </ThemeProvider>
        );
        const DatePickerElement = screen.getByTestId(
            TEST_ID
        ) as HTMLInputElement;
        fireEvent.click(DatePickerElement);

        const cellElements = await screen.findAllByText(month);

        fireEvent.click(cellElements[0]);

        await waitFor(() => {
            expect(formatRegex.test(DatePickerElement.value)).toBeTruthy();
        });
    });

    test("DatePicker[picker=quarter]", async () => {
        const quarter = "Q1";
        const formatRegex = new RegExp(/\d{4}-Q1/); // YYYY-Q1
        render(
            <ThemeProvider>
                <DatePicker data-testid={TEST_ID} picker="quarter" />
            </ThemeProvider>
        );
        const DatePickerElement = screen.getByTestId(
            TEST_ID
        ) as HTMLInputElement;
        fireEvent.click(DatePickerElement);

        const cellElements = await screen.findAllByText(quarter);

        fireEvent.click(cellElements[0]);

        await waitFor(() => {
            expect(formatRegex.test(DatePickerElement.value)).toBeTruthy();
        });
    });

    test("DatePicker[picker=year]", async () => {
        const year = dayjs().year();
        const formatRegex = new RegExp(/\d{4}/); // YYYY
        render(
            <ThemeProvider>
                <DatePicker data-testid={TEST_ID} picker="year" />
            </ThemeProvider>
        );
        const DatePickerElement = screen.getByTestId(
            TEST_ID
        ) as HTMLInputElement;
        fireEvent.click(DatePickerElement);

        const cellElements = await screen.findAllByText(year);

        fireEvent.click(cellElements[0]);

        await waitFor(() => {
            expect(formatRegex.test(DatePickerElement.value)).toBeTruthy();
        });
    });
});
