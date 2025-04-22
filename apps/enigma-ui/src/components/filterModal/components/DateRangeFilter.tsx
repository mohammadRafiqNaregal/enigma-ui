import React, { useRef } from "react";
import dayjs, { Dayjs as IDayJs } from "dayjs";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { Chip } from "@components/chip";
import { TimePicker } from "@components/timePicker";
import { RangePicker } from "@components/rangePicker";
import { IDisableQuickFilter, IFilterOption } from "../filterModal.types";
import {
    chipFilterItemClass,
    datePickerRow,
    desktopPickerMainContainer,
    desktopTimePickerContainer,
    rangePickerDropdown,
    rangePickerPopupContainer,
    StyledDateRangeChip,
    StyledDateRangeChipGroup,
    timePicker,
    timePickerPopup,
} from "../filterModal.styles";
import {
    FILTER_MODAL_DATA_IDS,
    FILTERS_DISPLAY_DATE_FORMAT,
    FILTERS_TIME_FORMAT,
    FILTERS_TIME_FORMAT_TWELVE_HOUR,
} from "../filterModal.constants";
import useDateRangeFilter from "./useDateRangeFilter";

export interface IDateRangeFilter<T extends Record<keyof T, IFilterOption[]>> {
    isSingleFilterMode: boolean;
    selectedFilters: Partial<T>;
    mode?: "single" | "multiple";
    selectedFilterType: keyof T;
    setSelectedFilters: (selectedFilters: Partial<T>) => void;
    showTimePicker?: boolean;
    minDate?: IDayJs;
    maxDate?: IDayJs;
    disabledQuickFilters: Array<IDisableQuickFilter>;
}

export interface IDateFilter {
    from: IDayJs;
    to: IDayJs;
    rangeType: string;
}

export const DEFAULT_FILTER = {
    from: dayjs(),
    to: dayjs(),
    rangeType: "custom",
};

const DateRangeFilter = <T extends Record<keyof T, IFilterOption[]>>(
    props: IDateRangeFilter<T>
) => {
    const endTimeRef = useRef<HTMLDivElement | null>(null);
    const startTimeRef = useRef<HTMLDivElement | null>(null);
    const calendarRef = useRef<HTMLDivElement | null>(null);
    const tokens = useEnigmaToken();
    const {
        filterOptions,
        localSelectedFilter,
        showTimePicker,
        isCustomDisabled,
        handleChipClick,
        disabledDate,
        handleStartTimeChange,
        handleEndTimeChange,
        handleCalendarChange,
    } = useDateRangeFilter(props);

    const _renderTimePicker = () => (
        <>
            <div className={timePicker(tokens)} ref={startTimeRef}>
                <div>Start Time: </div>
                <TimePicker
                    getPopupContainer={() =>
                        startTimeRef.current as HTMLElement
                    }
                    inputReadOnly
                    onChange={handleStartTimeChange}
                    value={dayjs(
                        dayjs(localSelectedFilter.from),
                        FILTERS_TIME_FORMAT
                    )}
                    showNow={false}
                    format={FILTERS_TIME_FORMAT_TWELVE_HOUR}
                    allowClear={false}
                    popupClassName={timePickerPopup}
                    use12Hours={true}
                    disabled={isCustomDisabled}
                    data-testid={FILTER_MODAL_DATA_IDS.DATE_PICKER_START_TIME}
                />
            </div>
            <div className={timePicker(tokens)} ref={endTimeRef}>
                <div>End Time: </div>
                <TimePicker
                    inputReadOnly
                    getPopupContainer={() => endTimeRef.current as HTMLElement}
                    onChange={handleEndTimeChange}
                    value={dayjs(
                        dayjs(localSelectedFilter.to),
                        FILTERS_TIME_FORMAT
                    )}
                    showNow={false}
                    format={FILTERS_TIME_FORMAT_TWELVE_HOUR}
                    allowClear={false}
                    popupClassName={timePickerPopup}
                    use12Hours={true}
                    disabled={isCustomDisabled}
                    data-testid={FILTER_MODAL_DATA_IDS.DATE_PICKER_END_TIME}
                />
            </div>
        </>
    );
    console.log("DateRangeFilter", tokens);

    return (
        <StyledDateRangeChip tokens={tokens}>
            <StyledDateRangeChipGroup
                tokens={tokens}
                data-testid={FILTER_MODAL_DATA_IDS.CHECKBOX_GROUP}
            >
                {!(
                    filterOptions.length === 1 &&
                    filterOptions[0].key === "custom"
                ) &&
                    filterOptions.map((filterItem) => {
                        const _isSelected =
                            localSelectedFilter.rangeType === filterItem.value;
                        return (
                            <Chip
                                data-testid={
                                    FILTER_MODAL_DATA_IDS.CHECKBOX_OPTION
                                }
                                key={filterItem.key}
                                selected={_isSelected}
                                size="medium"
                                className={chipFilterItemClass(tokens)}
                                onClick={() => handleChipClick(filterItem)}
                                disabled={Boolean(filterItem.isDisabled)}
                            >
                                {filterItem.title}
                            </Chip>
                        );
                    })}
            </StyledDateRangeChipGroup>
            <div className={datePickerRow(tokens)}>
                <div ref={calendarRef} className={desktopPickerMainContainer}>
                    <RangePicker
                        inputReadOnly
                        readOnly={true}
                        open
                        allowClear={false}
                        format={[
                            FILTERS_DISPLAY_DATE_FORMAT,
                            FILTERS_DISPLAY_DATE_FORMAT,
                        ]}
                        disabledDate={disabledDate}
                        placeholder={["From", "To"]}
                        value={[
                            dayjs(localSelectedFilter.from),
                            dayjs(localSelectedFilter.to),
                        ]}
                        getPopupContainer={() =>
                            calendarRef.current as HTMLElement
                        }
                        suffixIcon={null}
                        separator={null}
                        className={rangePickerDropdown(tokens)}
                        popupClassName={rangePickerPopupContainer(
                            isCustomDisabled,
                            tokens
                        )}
                        onCalendarChange={handleCalendarChange}
                        style={{ cursor: "not-allowed", pointerEvents: "none" }}
                    />
                </div>

                {showTimePicker && (
                    <div className={desktopTimePickerContainer}>
                        {_renderTimePicker()}
                    </div>
                )}
            </div>
        </StyledDateRangeChip>
    );
};

export default DateRangeFilter;
