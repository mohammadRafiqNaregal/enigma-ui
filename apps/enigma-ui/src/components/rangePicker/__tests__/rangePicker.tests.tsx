import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import dayjs, { extend as extendDayjs } from "dayjs";
import weekOfYear from "dayjs/plugin/weekOfYear";
import { ThemeProvider } from "@providers/themeProvider";
import { RangePicker } from "../rangePicker";

extendDayjs(weekOfYear);

const TEST_ID = "range-picker";
const POPUP_CLASSNAME = "range-picker-popover";
const RANGE_PICKER_LABEL = "RANGE_PICKER_LABEL";
const RANGE_PICKER_HELPER_TEXT = "RANGE_PICKER_HELPER_TEXT";

describe("Simple RangePicker", () => {
    let page: Element;

    beforeEach(() => {
        const { container } = render(
            <ThemeProvider>
                <RangePicker
                    data-testid={TEST_ID}
                    popupClassName={POPUP_CLASSNAME}
                    format="DD-MM-YYYY"
                    label={RANGE_PICKER_LABEL}
                    helperText={RANGE_PICKER_HELPER_TEXT}
                />
            </ThemeProvider>
        );
        page = container;
    });

    test("renders RangePicker", async () => {
        const RangePickerElements = screen.queryAllByTestId(TEST_ID);
        expect(RangePickerElements.length).toEqual(2);
        expect(screen.queryByText(RANGE_PICKER_LABEL)).toBeInTheDocument();
        expect(
            screen.queryByText(RANGE_PICKER_HELPER_TEXT)
        ).toBeInTheDocument();
    });

    test("render RangePicker dropdown", async () => {
        const RangePickerElements = screen.queryAllByTestId(TEST_ID);
        fireEvent.click(RangePickerElements[0]);
        waitFor(() => {
            const isPopupVisible =
                page.getElementsByClassName(POPUP_CLASSNAME).length > 0;
            expect(isPopupVisible).toBeTruthy();
        });
    });

    test("select a date from dropdown", async () => {
        const date = "12";
        const RangePickerElements = screen.queryAllByTestId(
            TEST_ID
        ) as HTMLInputElement[];
        fireEvent.click(RangePickerElements[0]);

        const cellElements = await screen.findAllByText(date);
        fireEvent.click(cellElements[0]);
        fireEvent.click(cellElements[1]);

        await waitFor(() => {
            expect(RangePickerElements[0].value.startsWith(date)).toBeTruthy();
            expect(RangePickerElements[1].value.startsWith(date)).toBeTruthy();
        });
    });
});

describe("Disabled RangePicker", () => {
    test("render disabled RangePicker", async () => {
        const { container } = render(
            <ThemeProvider>
                <RangePicker
                    data-testid={TEST_ID}
                    disabled
                    popupClassName={POPUP_CLASSNAME}
                />
            </ThemeProvider>
        );
        const RangePickerElements = screen.queryAllByTestId(
            TEST_ID
        ) as HTMLInputElement[];
        await waitFor(() => {
            expect(RangePickerElements[0].disabled).toBeTruthy();
            expect(RangePickerElements[1].disabled).toBeTruthy();
        });

        fireEvent.click(RangePickerElements[0]);

        await waitFor(() => {
            const isPopupVisible =
                container.getElementsByClassName(POPUP_CLASSNAME).length > 0;
            expect(isPopupVisible).toBeFalsy();
        });
    });
});

describe("RangePicker date formats", () => {
    test("DD/MM/YY RangePicker", async () => {
        const date = "12";
        const formatRegex = new RegExp(/\d\d\/\d\d\/\d\d/); // DD/MM/YY

        render(
            <ThemeProvider>
                <RangePicker data-testid={TEST_ID} format="DD/MM/YY" />
            </ThemeProvider>
        );

        const RangePickerElements = screen.queryAllByTestId(
            TEST_ID
        ) as HTMLInputElement[];
        fireEvent.click(RangePickerElements[0]);

        const cellElements = await screen.findAllByText(date);

        fireEvent.click(cellElements[0]);
        fireEvent.click(cellElements[1]);

        await waitFor(() => {
            expect(formatRegex.test(RangePickerElements[0].value)).toBeTruthy();
            expect(formatRegex.test(RangePickerElements[1].value)).toBeTruthy();
        });
    });
});

describe("RangePicker Types", () => {
    test("RangePicker[picker=week]", async () => {
        const week = dayjs().week();
        const formatRegex = new RegExp(/\d{4}-\d\d?[a-z]{2}/); // YYYY-week
        render(
            <ThemeProvider>
                <RangePicker data-testid={TEST_ID} picker="week" />
            </ThemeProvider>
        );
        const RangePickerElements = screen.queryAllByTestId(
            TEST_ID
        ) as HTMLInputElement[];
        fireEvent.click(RangePickerElements[0]);

        const cellElements = await screen.findAllByText(week);

        fireEvent.click(cellElements[0]);
        fireEvent.click(cellElements[0]);

        await waitFor(() => {
            expect(formatRegex.test(RangePickerElements[0].value)).toBeTruthy();
            expect(formatRegex.test(RangePickerElements[1].value)).toBeTruthy();
        });
    });

    test("RangePicker[picker=month]", async () => {
        const month = "Jan";
        const formatRegex = new RegExp(/\d{4}-\d{2}/); // YYYY-MM
        render(
            <ThemeProvider>
                <RangePicker data-testid={TEST_ID} picker="month" />
            </ThemeProvider>
        );
        const RangePickerElements = screen.queryAllByTestId(
            TEST_ID
        ) as HTMLInputElement[];
        fireEvent.click(RangePickerElements[0]);

        const cellElements = await screen.findAllByText(month);

        fireEvent.click(cellElements[0]);
        fireEvent.click(cellElements[1]);

        await waitFor(() => {
            expect(formatRegex.test(RangePickerElements[0].value)).toBeTruthy();
            expect(formatRegex.test(RangePickerElements[1].value)).toBeTruthy();
        });
    });

    test("RangePicker[picker=quarter]", async () => {
        const quarter = "Q1";
        const formatRegex = new RegExp(/\d{4}-Q1/); // YYYY-Q1
        render(
            <ThemeProvider>
                <RangePicker data-testid={TEST_ID} picker="quarter" />
            </ThemeProvider>
        );
        const RangePickerElements = screen.queryAllByTestId(
            TEST_ID
        ) as HTMLInputElement[];
        fireEvent.click(RangePickerElements[0]);

        const cellElements = await screen.findAllByText(quarter);

        fireEvent.click(cellElements[0]);
        fireEvent.click(cellElements[1]);

        await waitFor(() => {
            expect(formatRegex.test(RangePickerElements[0].value)).toBeTruthy();
            expect(formatRegex.test(RangePickerElements[1].value)).toBeTruthy();
        });
    });

    test("RangePicker[picker=year]", async () => {
        const year = dayjs().year();
        const formatRegex = new RegExp(/\d{4}/); // YYYY
        render(
            <ThemeProvider>
                <RangePicker data-testid={TEST_ID} picker="year" />
            </ThemeProvider>
        );
        const RangePickerElements = screen.queryAllByTestId(
            TEST_ID
        ) as HTMLInputElement[];
        fireEvent.click(RangePickerElements[0]);

        const cellElements = await screen.findAllByText(year);

        fireEvent.click(cellElements[0]);
        fireEvent.click(cellElements[0]);

        await waitFor(() => {
            expect(formatRegex.test(RangePickerElements[0].value)).toBeTruthy();
            expect(formatRegex.test(RangePickerElements[1].value)).toBeTruthy();
        });
    });
});
