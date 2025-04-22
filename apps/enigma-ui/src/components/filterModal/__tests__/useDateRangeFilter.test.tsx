import { act, renderHook } from "@testing-library/react";
import dayjs from "dayjs";
import useDateRangeFilter from "../components/useDateRangeFilter";
import { FILTER_OPTIONS } from "../filterModal.constants";

describe("useDateRangeFilter", () => {
    let setSelectedFiltersMock: jest.Mock;
    const setup = (overrideProps = {}) => {
        setSelectedFiltersMock = jest.fn();
        const props = {
            selectedFilters: {},
            selectedFilterType: "date",
            setSelectedFilters: setSelectedFiltersMock,
            showTimePicker: true,
            isSingleFilterMode: true,
            disabledQuickFilters: [],
            ...overrideProps,
        };

        return renderHook(() => useDateRangeFilter(props));
    };
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("should initialize with default values", () => {
        const { result } = setup();
        expect(result.current.localSelectedFilter.rangeType).toBe("custom");
    });

    it("should return correct filterOptions excluding disabled", () => {
        const { result } = setup({ disabledQuickFilters: ["past6months"] });
        expect(
            result.current.filterOptions.some(
                (opt) => opt.key === "past6months"
            )
        ).toBe(false);
    });

    it("should update filter on chip click (quick filters)", () => {
        const { result } = setup();
        const filterItem = FILTER_OPTIONS.past3months;

        act(() => {
            result.current.handleChipClick(filterItem);
        });

        expect(setSelectedFiltersMock).toHaveBeenCalled();
        expect(result.current.localSelectedFilter.rangeType).toBe(
            "past3months"
        );
    });

    it("should disable dates outside min/max range", () => {
        const { result } = setup();
        const tooEarly = dayjs().subtract(25, "month");
        const tooLate = dayjs().add(1, "month");
        const valid = dayjs();

        expect(result.current.disabledDate(tooEarly)).toBe(true);
        expect(result.current.disabledDate(tooLate)).toBe(true);
        expect(result.current.disabledDate(valid)).toBe(false);
    });

    it("should handle calendar date change", () => {
        const { result } = setup();
        const start = dayjs().subtract(1, "day");
        const end = dayjs();

        act(() => {
            result.current.handleCalendarChange([start, end]);
        });

        expect(setSelectedFiltersMock).toHaveBeenCalled();
        expect(result.current.localSelectedFilter.from.isSame(start)).toBe(
            true
        );
        expect(result.current.localSelectedFilter.to.isSame(end)).toBe(true);
    });

    it("should not update filter if date range is invalid", () => {
        const { result } = setup();

        act(() => {
            result.current.handleCalendarChange([null, null]);
        });

        expect(setSelectedFiltersMock).not.toHaveBeenCalled();
    });

    it("should handle start time change correctly", () => {
        const { result } = setup();
        const time = dayjs("2025-03-30T10:00:00");

        act(() => {
            result.current.handleStartTimeChange(time);
        });

        expect(setSelectedFiltersMock).toHaveBeenCalled();
    });

    it("should handle end time change correctly", () => {
        const { result } = setup();
        const time = dayjs("2025-03-30T18:00:00");

        act(() => {
            result.current.handleEndTimeChange(time);
        });

        expect(setSelectedFiltersMock).toHaveBeenCalled();
    });

    it('should not allow selecting custom date if "custom" is disabled', () => {
        const { result } = setup({ disabledQuickFilters: ["custom"] });
        const tooEarly = dayjs().subtract(1, "month");
        const tooLate = dayjs().add(1, "month");

        expect(result.current.disabledDate(tooEarly)).toBe(true);
        expect(result.current.disabledDate(tooLate)).toBe(true);
    });
    it("should not update filter if only one date is selected", () => {
        const { result } = setup();
        const start = dayjs();

        act(() => {
            result.current.handleCalendarChange([start, null]);
        });

        expect(setSelectedFiltersMock).not.toHaveBeenCalled();
    });

    it("should clean up or reset on unmount", () => {
        const { unmount } = setup();
        unmount();
    });

    it("should allow dates on the min/max boundary", () => {
        const { result } = setup();
        const min = dayjs().subtract(24, "month");
        const max = dayjs();
        expect(result.current.disabledDate(min)).toBe(false);
        expect(result.current.disabledDate(max)).toBe(false);
    });
});
