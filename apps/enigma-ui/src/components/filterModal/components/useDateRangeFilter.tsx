import { useEffect, useMemo, useRef, useState } from "react";
import dayjs, { Dayjs as IDayJs } from "dayjs";
import { isEqual, merge } from "lodash";
import isoWeek from "dayjs/plugin/isoWeek";
import {
    IDateRangeFilter,
    IDisableQuickFilter,
    IFilterOption,
} from "../filterModal.types";
import {
    FILTER_OPTIONS,
    FILTERS_FUNCTIONAL_DATE_FORMAT,
    FILTERS_TIME_FORMAT,
} from "../filterModal.constants";
import { IDateFilter } from "./DateRangeFilter";
dayjs.extend(isoWeek);

const useDateRangeFilter = <T extends Record<keyof T, IFilterOption[]>>(
    props: IDateRangeFilter<T>
) => {
    const today = dayjs();
    const DEFAULT_FILTER = {
        from: today.valueOf(),
        to: today.valueOf(),
        rangeType: "custom",
    };
    const {
        setSelectedFilters,
        selectedFilters,
        selectedFilterType,
        showTimePicker,
        minDate = dayjs().subtract(24, "month").startOf("day").valueOf(),
        maxDate = dayjs().endOf("day").valueOf(),
        handleError,
        maxAllowedRange = 396,
        disabledQuickFilters = [],
    } = props;

    const focusedRef = useRef("to");
    const filterOptions = Object.values(FILTER_OPTIONS).filter(
        (el: IFilterOption) =>
            !disabledQuickFilters.includes(el.key as IDisableQuickFilter)
    ) as Array<IFilterOption>;
    const [localSelectedFilter, setLocalSelectedFilter] =
        useState<IDateFilter>(DEFAULT_FILTER);

    const _currentFilter = useMemo(
        () =>
            (selectedFilters[selectedFilterType]?.[0] ||
                DEFAULT_FILTER) as unknown as IDateFilter,
        [selectedFilters, selectedFilterType]
    );

    const _getDateRange = (filterItem: Partial<IFilterOption>): IDateFilter => {
        let data: IDateFilter = {
            rangeType: filterItem.value ?? "custom",
            from: today.valueOf(),
            to: today.valueOf(),
        };
        switch (filterItem.value) {
            // use enum variables
            case FILTER_OPTIONS.past6months.value:
                data = {
                    ...data,
                    from: today.subtract(6, "month").startOf("day").valueOf(),
                    to: today.endOf("day").valueOf(),
                };
                break;
            case FILTER_OPTIONS.past3months.value:
                data = {
                    ...data,
                    from: today.subtract(3, "month").startOf("day").valueOf(),
                    to: today.endOf("day").valueOf(),
                };
                break;
            case FILTER_OPTIONS.month.value:
                data = {
                    ...data,
                    from: today.startOf("month").valueOf(),
                    to: today.endOf("month").valueOf(),
                };
                break;
            case FILTER_OPTIONS.week.value:
                data = {
                    ...data,
                    from: today.startOf("isoWeek").valueOf(),
                    to: today.endOf("isoWeek").valueOf(),
                };
                break;
            case FILTER_OPTIONS.yesterday.value:
                data = {
                    ...data,
                    from: today.subtract(1, "day").startOf("day").valueOf(),
                    to: today.subtract(1, "day").endOf("day").valueOf(),
                };
                break;
            case FILTER_OPTIONS.tomorrow.value:
                data = {
                    ...data,
                    from: today.add(1, "day").startOf("day").valueOf(),
                    to: today.add(1, "day").endOf("day").valueOf(),
                };
                break;
            case FILTER_OPTIONS.today.value:
            default:
                data = {
                    ...data,
                    from: today.startOf("day").valueOf(),
                    to: today.endOf("day").valueOf(),
                };
                break;
        }
        if (dayjs(data.from).isBefore(dayjs(minDate))) {
            data.from = minDate;
        }
        if (dayjs(data.to).isAfter(maxDate)) {
            data.to = maxDate;
        }
        return data;
    };

    useEffect(() => {
        if (!isEqual(localSelectedFilter, _currentFilter)) {
            let initFilter = merge(localSelectedFilter, _currentFilter);

            if (_currentFilter?.rangeType !== "custom") {
                initFilter = merge(
                    initFilter,
                    _getDateRange({ value: _currentFilter?.rangeType })
                );
            }

            setLocalSelectedFilter(
                merge(initFilter, {
                    to: initFilter.to,
                    from: initFilter.from,
                })
            );

            if (!isEqual(initFilter, _currentFilter)) {
                setSelectedFilters({
                    ...selectedFilters,
                    [selectedFilterType]: [
                        merge(initFilter, {
                            ...initFilter,
                            from: initFilter.from.valueOf(),
                            to: initFilter.to.valueOf(),
                        }),
                    ],
                });
            }
        }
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
                    ? dayjs(localSelectedFilter.from)
                    : dayjs(localSelectedFilter.to)
            ).format(FILTERS_TIME_FORMAT);
        } else {
            _time = dayjs(time).format(FILTERS_TIME_FORMAT);
            _date = dayjs(
                type === "from"
                    ? dayjs(localSelectedFilter.from)
                    : dayjs(localSelectedFilter.to)
            ).format(FILTERS_FUNCTIONAL_DATE_FORMAT);
        }
        return {
            [type]: dayjs(_date)
                .hour(dayjs(_time, FILTERS_TIME_FORMAT).hour())
                .minute(dayjs(_time, FILTERS_TIME_FORMAT).minute())
                .second(dayjs(_time, FILTERS_TIME_FORMAT).second())
                .millisecond(0)
                .valueOf(),
        };
    };

    const _updateFilter = (updatedFilter: IDateFilter) => {
        const diff =
            dayjs(updatedFilter.to).diff(updatedFilter.from, "day") + 1;

        if (diff > maxAllowedRange) {
            handleError({
                iserror: true,
                key: selectedFilterType,
                err: `Maximum allowed range is ${maxAllowedRange} days`,
            });
        } else {
            handleError({ iserror: false, key: selectedFilterType, err: "" });
        }
        const newSelectedFilter: Partial<T> = {
            ...selectedFilters,
            [selectedFilterType]: [
                {
                    ...updatedFilter,
                    from: updatedFilter.from,
                    to: updatedFilter.to,
                },
            ],
        } as unknown as Partial<T>;

        setLocalSelectedFilter(updatedFilter);
        setSelectedFilters(newSelectedFilter);
    };
    const handleChipClick = (filterItem: IFilterOption) => {
        const updatedFilter = _getDateRange(filterItem);
        _updateFilter(updatedFilter);
    };

    const handleStartTimeChange = (time: IDayJs) => {
        const updatedFilter: IDateFilter = {
            ...localSelectedFilter,
            rangeType: "custom",
            ..._combineDateAndTime({ time }, "from"),
        };

        _updateFilter(updatedFilter);
    };

    const handleEndTimeChange = (time: IDayJs) => {
        const updatedFilter: IDateFilter = {
            ...localSelectedFilter,
            rangeType: "custom",
            ..._combineDateAndTime({ time }, "to"),
        };
        _updateFilter(updatedFilter);
    };

    const _toggleInputFocus = () => {
        const start = document.getElementById("startInput");
        const end = document.getElementById("endInput");
        if (focusedRef.current === "from") {
            focusedRef.current = "to";
            end?.blur();
            start?.focus();
        } else {
            focusedRef.current = "from";
            start?.blur();
            end?.focus();
        }
    };

    const _updateDate = (startDate: IDayJs, endDate: IDayJs) => {
        if (disabledQuickFilters.includes("custom")) {
            _updateFilter(localSelectedFilter);
        } else {
            _toggleInputFocus();
            const updatedFilter: IDateFilter = {
                ...localSelectedFilter,
                rangeType: "custom",
                ..._combineDateAndTime(
                    { date: startDate.startOf("day") },
                    "from"
                ),
                ..._combineDateAndTime({ date: endDate.startOf("day") }, "to"),
            };

            _updateFilter(updatedFilter);
        }
    };

    const handleCalendarChange = (
        ranges: [IDayJs | null, IDayJs | null]
    ): void => {
        let [startDate, endDate] = ranges;

        if (!startDate || !endDate) {
            return;
        }
        const isStartDateInvalid =
            startDate.isBefore(dayjs(minDate)) ||
            startDate.isAfter(dayjs(maxDate));
        const isEndDateInvalid =
            endDate.isAfter(dayjs(maxDate)) || endDate.isBefore(dayjs(minDate));
        if (isStartDateInvalid || isEndDateInvalid) {
            return;
        }
        if (startDate.isAfter(endDate)) {
            [startDate, endDate] = [endDate, startDate];
        }
        _updateDate(startDate, endDate);
    };

    return {
        filterOptions,
        localSelectedFilter,
        showTimePicker,
        isCustomDisabled: disabledQuickFilters.includes("custom"),
        maxAllowedRange,
        minDate,
        maxDate,

        handleChipClick,
        handleStartTimeChange,
        handleEndTimeChange,
        handleCalendarChange,
    };
};
export default useDateRangeFilter;
