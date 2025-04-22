import { useEffect, useState } from "react";
import dayjs, { Dayjs as IDayJs } from "dayjs";
import { IDisableQuickFilter, IFilterOption } from "../filterModal.types";
import {
    FILTER_OPTIONS,
    FILTERS_FUNCTIONAL_DATE_FORMAT,
    FILTERS_TIME_FORMAT,
} from "../filterModal.constants";
import {
    DEFAULT_FILTER,
    IDateFilter,
    IDateRangeFilter,
} from "./DateRangeFilter";

const useDateRangeFilter = <T extends Record<keyof T, IFilterOption[]>>(
    props: IDateRangeFilter<T>
) => {
    const {
        setSelectedFilters,
        selectedFilters,
        selectedFilterType,
        showTimePicker,
        minDate = dayjs().subtract(24, "month").startOf("day"),
        maxDate = dayjs().endOf("day"),
        disabledQuickFilters = [],
    } = props;

    const filterOptions = Object.values(FILTER_OPTIONS).filter(
        (el: IFilterOption) =>
            !disabledQuickFilters.includes(el.key as IDisableQuickFilter)
    ) as Array<IFilterOption>;

    const [localSelectedFilter, setLocalSelectedFilter] =
        useState<IDateFilter>(DEFAULT_FILTER);

    const _currentFilter = selectedFilters[
        selectedFilterType
    ] as unknown as IDateFilter;

    const _getDateRange = (filterItem: Partial<IFilterOption>): IDateFilter => {
        const today = dayjs();
        let data: IDateFilter = {
            rangeType: filterItem.value ?? "custom",
            from: today,
            to: today,
        };
        switch (filterItem.value) {
            case "past6months":
                data = {
                    ...data,
                    from: today.subtract(6, "month").startOf("day"),
                    to: today.endOf("day"),
                };
                break;
            case "past3months":
                data = {
                    ...data,
                    from: today.subtract(3, "month").startOf("day"),
                    to: today.endOf("day"),
                };
                break;
            case "month":
                data = {
                    ...data,
                    from: today.startOf("month"),
                    to: today.endOf("month"),
                };
                break;
            case "week":
                data = {
                    ...data,
                    from: today.startOf("week"),
                    to: today.endOf("week"),
                };
                break;
            case "tomorrow":
                data = {
                    ...data,
                    from: today.add(1, "day").startOf("day"),
                    to: today.add(1, "day").endOf("day"),
                };
                break;
            case "today":
            default:
                data = {
                    ...data,
                    from: today.startOf("day"),
                    to: today.endOf("day"),
                };
                break;
        }
        return data;
    };

    useEffect(() => {
        setLocalSelectedFilter((prev) => ({
            ...prev,
            ..._currentFilter,
            ...(_currentFilter?.rangeType !== "custom"
                ? _getDateRange({
                      value: _currentFilter?.rangeType,
                  })
                : {}),
        }));
    }, [_currentFilter]);

    const _combineDateAndTime = (
        obj: Record<string, IDayJs>,
        type: "from" | "to"
    ) => {
        const { date, time } = obj;
        let _date = "";
        let _time = "";

        if (date) {
            _date = dayjs(date).format(FILTERS_FUNCTIONAL_DATE_FORMAT);
            _time = dayjs(
                type === "from"
                    ? localSelectedFilter.from.startOf("day")
                    : localSelectedFilter.to
            ).format(FILTERS_TIME_FORMAT);
        } else {
            _time = dayjs(time).format(FILTERS_TIME_FORMAT);
            _date = dayjs(
                type === "from"
                    ? localSelectedFilter.from
                    : localSelectedFilter.to
            ).format(FILTERS_FUNCTIONAL_DATE_FORMAT);
        }
        return { [type]: dayjs(`${_date} ${_time}`) };
    };

    const _updateFilter = (updatedFilter: IDateFilter) => {
        const newSelectedFilter: Partial<T> = {
            ...selectedFilters,
            [selectedFilterType]: {
                ...updatedFilter,
                from: updatedFilter.from.valueOf(),
                to: updatedFilter.to.valueOf(),
            },
        } as unknown as Partial<T>;

        setLocalSelectedFilter(updatedFilter);
        setSelectedFilters(newSelectedFilter);
    };
    const handleChipClick = (filterItem: IFilterOption) => {
        const updatedFilter = _getDateRange(filterItem);
        _updateFilter(updatedFilter);
    };

    const disabledDate = (current: IDayJs) => {
        if (disabledQuickFilters.includes("custom")) {
            if (localSelectedFilter.from && localSelectedFilter.to) {
                return (
                    current < localSelectedFilter.from ||
                    current > localSelectedFilter.to
                );
            }
            return true;
        }
        return current < minDate || current > maxDate;
    };

    const handleStartTimeChange = (time: IDayJs) => {
        const updatedFilter: IDateFilter = {
            ...localSelectedFilter,
            ..._combineDateAndTime({ time }, "from"),
        };
        _updateFilter(updatedFilter);
    };

    const handleEndTimeChange = (time: IDayJs) => {
        const updatedFilter: IDateFilter = {
            ...localSelectedFilter,
            ..._combineDateAndTime({ time }, "to"),
        };
        _updateFilter(updatedFilter);
    };
    const handleCalendarChange = (
        ranges: [IDayJs | null, IDayJs | null]
    ): void => {
        const [startDate, endDate] = ranges;

        if (!startDate || !endDate) {
            return;
        }
        if (disabledQuickFilters.includes("custom")) {
            _updateFilter(localSelectedFilter);
        } else {
            const updatedFilter: IDateFilter = {
                ...localSelectedFilter,
                rangeType: "custom",
                from: startDate,
                to: endDate,
            };

            _updateFilter(updatedFilter);
        }
    };

    return {
        filterOptions,
        localSelectedFilter,
        showTimePicker,
        isCustomDisabled: disabledQuickFilters.includes("custom"),
        handleChipClick,
        disabledDate,
        handleStartTimeChange,
        handleEndTimeChange,
        handleCalendarChange,
    };
};
export default useDateRangeFilter;
