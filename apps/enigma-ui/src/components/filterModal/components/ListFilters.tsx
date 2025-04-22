import React, { useState } from "react";
import isEmpty from "lodash/isEmpty";
import { SearchOutlined } from "@phonepe/enigma-ui-icons";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { InputProps as IInputProps, Input } from "@components/input";
import { IFilterOption } from "../filterModal.types";
import { Checkbox } from "../../checkbox";
import {
    listItemCheckboxClass,
    listItemWrapperClass,
    StyledListFilterWrapper,
    StyledListItem,
    StyledNoResultWrapper,
} from "../filterModal.styles";
import { FILTER_MODAL_DATA_IDS } from "../filterModal.constants";

export interface IListFiltersProps<T extends Record<keyof T, IFilterOption[]>> {
    isSingleFilterMode: boolean;
    mode?: "single" | "multiple";
    filterOptions: IFilterOption[];
    childFilters?: (keyof T)[];
    selectedFilterType: keyof T;
    selectedFilters: Partial<T>;
    setSelectedFilters: (selectedFilters: Partial<T>) => void;
    inputProps?: IInputProps;
}

const ListFilters = <T extends Record<keyof T, IFilterOption[]>>(
    props: IListFiltersProps<T>
) => {
    const {
        isSingleFilterMode,
        mode = "multiple",
        filterOptions = [],
        childFilters = [],
        selectedFilterType,
        selectedFilters,
        setSelectedFilters,
        inputProps: parentInputProps = {},
    } = props;
    const tokens = useEnigmaToken();

    const [searchInput, setSearchInput] = useState("");
    const isMultiSelectEnabled = mode === "multiple";

    const handleInputChange = (
        ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setSearchInput(ev.target?.value);
    };

    const handleOptionClick = (selectedOption: IFilterOption) => {
        let _updatedFilters = { ...selectedFilters };
        if (!_updatedFilters[selectedFilterType]) {
            _updatedFilters[selectedFilterType] =
                [] as IFilterOption[] as T[keyof T];
        }
        const currentOptionIndex = _updatedFilters[selectedFilterType]
            ?.map((opt) => opt.value)
            ?.indexOf(selectedOption.value) as number;

        if (!isMultiSelectEnabled) {
            _updatedFilters[selectedFilterType] =
                currentOptionIndex === -1
                    ? ([selectedOption] as T[keyof T])
                    : ([] as IFilterOption[] as T[keyof T]);
        } else {
            if (currentOptionIndex > -1) {
                _updatedFilters[selectedFilterType]?.splice(
                    currentOptionIndex,
                    1
                );
                childFilters?.forEach(
                    (filter) => delete _updatedFilters[filter]
                );
            } else {
                _updatedFilters[selectedFilterType]?.push(selectedOption);
            }
        }
        if (isSingleFilterMode) {
            _updatedFilters = {
                [selectedFilterType]: _updatedFilters[selectedFilterType],
            } as Partial<T>;
        }
        setSelectedFilters(_updatedFilters);
    };

    const renderListWithSearch = () => {
        const _searchInput = searchInput?.toLowerCase();
        const optionsRenderer = filterOptions
            .map((optionItem) => {
                const _optionSearchString =
                    optionItem.searchText?.toLowerCase();
                const isSelected = selectedFilters[selectedFilterType]?.find(
                    (opt) => opt.value === optionItem.value
                );

                if (
                    !_searchInput ||
                    (_searchInput &&
                        _optionSearchString?.includes(_searchInput))
                ) {
                    const disabledState =
                        !isSelected &&
                        (
                            optionItem.isDisabled as (
                                filters: Partial<T>
                            ) => boolean
                        )?.(selectedFilters);
                    return (
                        <StyledListItem
                            data-testid={
                                FILTER_MODAL_DATA_IDS.AUTOCOMPLETE_OPTION
                            }
                            tokens={tokens}
                            active={Boolean(isSelected)}
                            disabled={disabledState}
                            key={optionItem.key}
                        >
                            <Checkbox
                                data-testid={
                                    FILTER_MODAL_DATA_IDS.AUTOCOMPLETE_INPUT
                                }
                                onChange={() => handleOptionClick(optionItem)}
                                disabled={disabledState}
                                checked={Boolean(isSelected)}
                                className={listItemCheckboxClass(tokens)}
                                value={optionItem.value}
                            >
                                {optionItem.title}
                            </Checkbox>
                        </StyledListItem>
                    );
                }
            })
            .filter((opt) => opt);

        if (isEmpty(optionsRenderer)) {
            return (
                <StyledNoResultWrapper
                    data-testid={
                        FILTER_MODAL_DATA_IDS.AUTOCOMPLETE_NOT_FOUND_WRAPPER
                    }
                    tokens={tokens}
                >
                    <SearchOutlined width={30} height={30} />
                    {searchInput ? (
                        <>
                            <div>
                                <strong>{searchInput}</strong> not found.
                            </div>
                            <div>
                                Your search “{searchInput}” did not match any
                                result. Please try again.
                            </div>
                        </>
                    ) : (
                        "No result found."
                    )}
                </StyledNoResultWrapper>
            );
        }

        return <ul className={listItemWrapperClass}>{optionsRenderer}</ul>;
    };

    const inputProps: IInputProps = {
        id: "inlineSearch",
        size: "large",
        placeholder: "Search by Name or ID",
        allowClear: true,
        disabled: isEmpty(filterOptions),
        style: { borderRadius: 0, borderTop: 0, borderLeft: 0, borderRight: 0 },
        value: searchInput,
        onChange: handleInputChange,
        prefix: <SearchOutlined width={22} height={22} />,
        ...parentInputProps,
    };
    return (
        <StyledListFilterWrapper
            data-testid={FILTER_MODAL_DATA_IDS.AUTOCOMPLETE_WRAPPER}
        >
            <Input {...inputProps} />
            {renderListWithSearch()}
        </StyledListFilterWrapper>
    );
};

export default ListFilters;
