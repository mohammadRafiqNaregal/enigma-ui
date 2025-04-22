import React, { useEffect, useState } from "react";
import isEmpty from "lodash/isEmpty";
import {
    CloseOutlined,
    AlertCircleOutlined,
    XOutlined,
} from "@phonepe/enigma-ui-icons";
import dayjs from "dayjs";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { Button } from "@components/button";
import { Tooltip } from "@components/tooltip";
import { Loader } from "@components/loader";
import {
    filterModalFooterClass,
    filterModalBodyClass,
    modalCloseButtonClass,
    StyledFilterModal,
    StyledModalFooter,
    StyledModalTitle,
    StyledFilterMenuWrapper,
    StyledFilterMenuItem,
    FilterCountPlaceHolder,
    StyledFilterCount,
    StyledNoResultWrapper,
    StyledCustomFilterRenderer,
    StyledLoaderWrapper,
    countClass,
    removeClass,
} from "./filterModal.styles";
import {
    IFilterModalProps,
    IFilterOption,
    TFilterTypeConfig,
} from "./filterModal.types";
import { FILTER_MODAL_DATA_IDS, FILTER_TYPES } from "./filterModal.constants";
import CheckboxFilters from "./components/CheckboxFilters";
import RadioFilters from "./components/RadioFilters";
import ListFilters from "./components/ListFilters";
import DateRangeFilter from "./components/DateRangeFilter";

export const FilterModal = <T extends Record<keyof T, IFilterOption[]>>(
    props: IFilterModalProps<T>
) => {
    const {
        isOpen,
        isLoading,
        title = "Filters",
        mode,
        selectedFilters = {},
        defaultFilterType,
        filterTypeConfig,
        onClose,
        onApply,
        onClearAll,
        onFilterTypeChange,
        primaryCtaText = "Apply",
        secondaryCtaText = "Clear All Filters",
    } = props;
    const tokens = useEnigmaToken();

    const filterItemsArr = Object.values(filterTypeConfig) as Array<
        TFilterTypeConfig<T>
    >;
    const [localSelectedFilters, setLocalSelectedFilters] =
        useState<Partial<T>>(selectedFilters);
    const [selectedFilterType, setSelectedFilterType] = useState<keyof T>(
        filterItemsArr[0]?.key
    );

    // private functions start -----
    const _handleClearAllClick = () => {
        onClearAll?.();
        setLocalSelectedFilters({});
    };

    const _handleApplyClick = () => {
        onApply(localSelectedFilters);
    };

    const _handleCloseClick = () => {
        setLocalSelectedFilters(selectedFilters);
        onClose();
    };
    const _handleFilterTypeClick = (filterType: keyof T) => {
        const isFilterTypeDisabled =
            filterTypeConfig[filterType]?.isDisabled?.(
                localSelectedFilters
            )?.value;

        if (isFilterTypeDisabled || filterType === selectedFilterType) return;

        setSelectedFilterType(filterType);
        onFilterTypeChange(filterType, localSelectedFilters);
    };
    const _handleClearFilter = (filterType: keyof T) => {
        const localSelectedFilterCopy = JSON.parse(
            JSON.stringify(localSelectedFilters)
        );
        delete localSelectedFilterCopy[filterType];
        setLocalSelectedFilters(localSelectedFilterCopy);
    };

    const _getSize = (menuItem: TFilterTypeConfig<T>): number => {
        const item = localSelectedFilters[menuItem.key];
        if (Array.isArray(item)) {
            return item.length;
        }
        if (item && typeof item === "object") {
            return 1;
        }
        return 0;
    };

    // private functions end -----

    // hooks start -----
    useEffect(() => {
        if (!isOpen) return;

        if (!defaultFilterType) {
            _handleFilterTypeClick(filterItemsArr[0].key);
        } else if (defaultFilterType) {
            _handleFilterTypeClick(defaultFilterType);
        }
    }, [isOpen]);
    // hooks end -----

    // child components start -----
    const modalFooter = (
        <StyledModalFooter tokens={tokens}>
            <Button
                data-testid={FILTER_MODAL_DATA_IDS.CLEAR_ALL_BUTTON}
                type="secondary"
                onClick={_handleClearAllClick}
            >
                {secondaryCtaText}
            </Button>
            <Button
                data-testid={FILTER_MODAL_DATA_IDS.APPLY_BUTTON}
                type="primary"
                onClick={_handleApplyClick}
            >
                {primaryCtaText}
            </Button>
        </StyledModalFooter>
    );

    const modalTitle = (
        <StyledModalTitle
            data-testid={FILTER_MODAL_DATA_IDS.TITLE}
            tokens={tokens}
        >
            {title}
            <Button
                style={{ width: "24px", height: "24px" }}
                className={modalCloseButtonClass}
                onClick={_handleCloseClick}
                type="tertiary"
                data-testid={FILTER_MODAL_DATA_IDS.CROSS_BUTTON}
                icon={<CloseOutlined />}
            />
        </StyledModalTitle>
    );

    const _renderFilterRHS = () => {
        const selectedFilterConfig = filterTypeConfig[selectedFilterType];

        if (isLoading) {
            return (
                <StyledLoaderWrapper
                    data-testid={FILTER_MODAL_DATA_IDS.LOADING_WRAPPER}
                    tokens={tokens}
                >
                    <Loader size="medium" />
                    <div>Loading filters, please wait...</div>
                </StyledLoaderWrapper>
            );
        }

        if (
            !["custom", "dateRange"].includes(selectedFilterConfig?.type) &&
            isEmpty(selectedFilterConfig?.filterOptions) &&
            !isLoading
        ) {
            return (
                <StyledNoResultWrapper
                    data-testid={FILTER_MODAL_DATA_IDS.NO_RESULT_WRAPPER}
                    tokens={tokens}
                >
                    <AlertCircleOutlined width={30} height={30} />
                    <div>Unable to load filters</div>
                    <div>
                        We are unable load filters at this moment. <br /> Please
                        try again later.
                    </div>
                </StyledNoResultWrapper>
            );
        }

        const childProps = {
            isSingleFilterMode: mode === "single",
            selectedFilterType: selectedFilterType,
            selectedFilters: localSelectedFilters,
            setSelectedFilters: setLocalSelectedFilters,
            mode: selectedFilterConfig.mode,
            filterOptions: selectedFilterConfig.filterOptions!,
            showSelectAll: selectedFilterConfig.showSelectAll,
            showTimePicker: selectedFilterConfig.showTimePicker,
            disabledQuickFilters:
                selectedFilterConfig?.disabledQuickFilters || [],
            minDate:
                selectedFilterConfig?.minDate ??
                dayjs().subtract(24, "month").startOf("day"),
            maxDate: selectedFilterConfig?.maxDate ?? dayjs().endOf("day"),
        };

        switch (selectedFilterConfig.type) {
            case FILTER_TYPES.checkbox:
                return <CheckboxFilters<T> {...childProps} />;
            case FILTER_TYPES.radio:
                return <RadioFilters<T> {...childProps} />;
            case FILTER_TYPES.list:
                return <ListFilters<T> {...childProps} />;
            case FILTER_TYPES.dateRange:
                return <DateRangeFilter<T> {...childProps} />;
            case FILTER_TYPES.custom:
                return (
                    <StyledCustomFilterRenderer
                        data-testid={
                            FILTER_MODAL_DATA_IDS.CUSTOM_RENDERER_WRAPPER
                        }
                    >
                        {selectedFilterConfig.customFilterRenderer ? (
                            <selectedFilterConfig.customFilterRenderer
                                {...childProps}
                            />
                        ) : null}
                    </StyledCustomFilterRenderer>
                );
        }
    };
    // child components end -----
    return (
        <StyledFilterModal
            data-testid={FILTER_MODAL_DATA_IDS.MODAL}
            maskClosable
            destroyOnClose
            open={isOpen}
            classNames={{
                footer: filterModalFooterClass,
                body: filterModalBodyClass,
            }}
            closable={false}
            footer={modalFooter}
            title={modalTitle}
            onCancel={_handleCloseClick}
        >
            <StyledFilterMenuWrapper
                data-testid={FILTER_MODAL_DATA_IDS.FILTER_TYPES}
                tokens={tokens}
            >
                {filterItemsArr.map((menuItem) => {
                    const _disabledState =
                        filterTypeConfig[menuItem.key]?.isDisabled?.(
                            localSelectedFilters
                        );
                    const activeItemDataId =
                        menuItem.key === selectedFilterType
                            ? {
                                  "data-testid":
                                      FILTER_MODAL_DATA_IDS.ACTIVE_FILTER_TYPE,
                              }
                            : {};
                    return (
                        <Tooltip
                            autoAdjustOverflow={false}
                            placement="right"
                            key={menuItem.key as string}
                            title={_disabledState?.reason}
                        >
                            <StyledFilterMenuItem
                                {...activeItemDataId}
                                tokens={tokens}
                                active={menuItem.key === selectedFilterType}
                                disabled={_disabledState?.value}
                                onClick={() =>
                                    _handleFilterTypeClick(menuItem.key)
                                }
                            >
                                <span
                                    data-testid={
                                        FILTER_MODAL_DATA_IDS.FILTER_TYPE_TITLE
                                    }
                                >
                                    {menuItem.title}
                                </span>
                                {_getSize(menuItem) ? (
                                    <StyledFilterCount
                                        tokens={tokens}
                                        onClick={(event) => {
                                            event.stopPropagation();
                                            _handleClearFilter(menuItem.key);
                                        }}
                                    >
                                        <span className={countClass}>
                                            {_getSize(menuItem)}
                                        </span>
                                        <span className={removeClass}>
                                            <XOutlined size="small" />
                                        </span>
                                    </StyledFilterCount>
                                ) : (
                                    <FilterCountPlaceHolder />
                                )}
                            </StyledFilterMenuItem>
                        </Tooltip>
                    );
                })}
            </StyledFilterMenuWrapper>
            {_renderFilterRHS()}
        </StyledFilterModal>
    );
};
