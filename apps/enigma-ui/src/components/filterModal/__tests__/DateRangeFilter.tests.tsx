import React from "react";
import { render, fireEvent, waitFor, screen } from "@testing-library/react";
import dayjs from "dayjs";
import { IDisableQuickFilter, IFilterOption } from "../filterModal.types";
import DateRangeFilter, {
    IDateRangeFilter,
} from "../components/DateRangeFilter";

interface IMockFilters {
    dateRange: IFilterOption[];
}

const mockFilterOptions: IFilterOption[] = [
    { value: "past6months", key: "past6months", title: "Past 6 Months" },
    { value: "past3months", key: "past3months", title: "Past 3 Months" },
    { value: "month", key: "month", title: "This Month" },
    { value: "week", key: "week", title: "This Week" },
    { value: "today", key: "today", title: "Today" },
    { value: "tomorrow", key: "tomorrow", title: "Tomorrow" },
    { value: "custom", key: "custom", title: "Custom" },
];

const mockProps: IDateRangeFilter<IMockFilters> = {
    isSingleFilterMode: false,
    selectedFilters: {},
    selectedFilterType: "dateRange",
    setSelectedFilters: jest.fn(),
    showTimePicker: true,
    disabledQuickFilters: ["tomorrow"],
};

describe("DateRangeFilter", () => {
    test("should contain required class names", () => {
        const { container } = render(<DateRangeFilter {...mockProps} />);

        expect(
            container.getElementsByClassName("ant-picker-active-bar").length
        ).toBeGreaterThan(0);

        expect(
            container.getElementsByClassName("ant-picker-input").length
        ).toBeGreaterThan(0);
        expect(
            container.getElementsByClassName("ant-picker-panel-container")
                .length
        ).toBeGreaterThan(0);
        expect(
            container.getElementsByClassName("ant-picker-panel").length
        ).toBeGreaterThan(0);
    });

    test("should render quick DateRangeFilter with filter options", () => {
        render(<DateRangeFilter {...mockProps} />);
        mockFilterOptions.forEach((chip: IFilterOption) => {
            if (
                mockProps.disabledQuickFilters.includes(
                    chip.key as IDisableQuickFilter
                )
            ) {
                expect(
                    screen.queryByText(chip.title as string)
                ).not.toBeInTheDocument();
            } else
                expect(
                    screen.getByText(chip.title as string)
                ).toBeInTheDocument();
        });
    });

    test("should not render any quick DateRangeFilter ", () => {
        render(
            <DateRangeFilter
                {...{
                    ...mockProps,
                    disabledQuickFilters: [
                        "past6months",
                        "past3months",
                        "month",
                        "week",
                        "today",
                        "tomorrow",
                    ],
                }}
            />
        );
        mockFilterOptions.forEach((chip: IFilterOption) => {
            expect(
                screen.queryByText(chip.title as string)
            ).not.toBeInTheDocument();
        });
    });

    test("should call setSelectedFilters with correct date range on chip click", async () => {
        render(<DateRangeFilter {...mockProps} />);
        const today = dayjs();
        const data = {
            past6months: {
                from: today.subtract(6, "month").startOf("day").valueOf(),
                to: today.endOf("day").valueOf(),
            },
            past3months: {
                from: today.subtract(3, "month").startOf("day").valueOf(),
                to: today.endOf("day").valueOf(),
            },
            month: {
                from: today.startOf("month").valueOf(),
                to: today.endOf("month").valueOf(),
            },
            week: {
                from: today.startOf("week").valueOf(),
                to: today.endOf("week").valueOf(),
            },
            today: {
                from: today.startOf("day").valueOf(),
                to: today.endOf("day").valueOf(),
            },
            custom: {
                from: today.startOf("day").valueOf(),
                to: today.endOf("day").valueOf(),
            },
        };
        for (const chip of mockFilterOptions) {
            if (
                mockProps.disabledQuickFilters.includes(
                    chip.key as IDisableQuickFilter
                )
            ) {
                expect(
                    screen.queryByText(chip.title as string)
                ).not.toBeInTheDocument();
            } else {
                const chipElement = screen.getByText(chip.title as string);
                fireEvent.click(chipElement);
                await waitFor(() => {
                    expect(mockProps.setSelectedFilters).toHaveBeenCalledWith({
                        dateRange: {
                            rangeType: chip.value,
                            ...data[chip.value],
                        },
                    });
                });
            }
        }
    }, 10000);

    test("should render TimePicker components when showTimePicker is true", () => {
        render(<DateRangeFilter {...mockProps} />);
        expect(screen.getByText("Start Time:")).toBeInTheDocument();
        expect(screen.getByText("End Time:")).toBeInTheDocument();
    });

    test("should not render TimePicker components when showTimePicker is false", () => {
        render(
            <DateRangeFilter {...{ ...mockProps, showTimePicker: false }} />
        );
        expect(screen.queryByText("Start Time:")).not.toBeInTheDocument();
        expect(screen.queryByText("End Time:")).not.toBeInTheDocument();
    });
});
