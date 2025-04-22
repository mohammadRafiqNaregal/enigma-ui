import { ReactNode } from "react";
import { Dayjs as IDayJs } from "dayjs";
import { ModalProps } from "@components/modal";
import { FILTER_OPTIONS } from "./filterModal.constants";

export const FilterModes = {
    single: "single",
    multiple: "multiple",
} as const;

export const FilterTypes = {
    checkbox: "checkbox",
    radio: "radio",
    list: "list",
    dateRange: "dateRange",
    custom: "custom",
} as const;

export interface IFilterOption<TValue = string> {
    key: string;
    title: ReactNode;
    value: TValue;
    searchText?: string; // For List Filter options
    prefix?: ReactNode;
    isDisabled?: boolean | (<T>(filters: Partial<T>) => boolean);
    options?: IFilterOption<TValue>[] | Map<string, IFilterOption<TValue>>;
    from?: IDayJs;
    to?: IDayJs;
    rangeType?: keyof typeof FILTER_OPTIONS;
}

export type TIsFilterTypeDisabled = <T>(filters: Partial<T>) => {
    value: boolean;
    reason: string;
};

interface ICustomFiltersProps<T extends Record<keyof T, IFilterOption[]>> {
    isSingleFilterMode: boolean;
    mode?: "single" | "multiple";
    selectedFilterType: keyof T;
    selectedFilters: Partial<T>;
    setSelectedFilters: (selectedFilters: Partial<T>) => void;
}
export type IDisableQuickFilter = keyof typeof FILTER_OPTIONS;

export type TFilterTypeConfig<
    TFilters extends Record<keyof TFilters, IFilterOption[]>,
> = {
    key: keyof TFilters;
    title: string;
    type: (typeof FilterTypes)[keyof typeof FilterTypes];
    mode?: (typeof FilterModes)[keyof typeof FilterModes];
    showSelectAll?: boolean;
    childFilters?: (keyof TFilters)[];
    isDisabled?: TIsFilterTypeDisabled;
    filterOptions?: IFilterOption[];
    minDate?: IDayJs;
    maxDate?: IDayJs;
    showTimePicker?: boolean;
    disabledQuickFilters?: Array<IDisableQuickFilter>;
    customFilterRenderer?: (
        props: ICustomFiltersProps<TFilters>
    ) => JSX.Element;
};
export interface IFilterModalProps<T extends Record<keyof T, IFilterOption[]>>
    extends ModalProps {
    isOpen: boolean;
    isLoading: boolean;
    title?: ReactNode;
    mode?: (typeof FilterModes)[keyof typeof FilterModes];
    selectedFilters: Partial<T>;
    defaultFilterType?: keyof T;
    filterTypeConfig: Record<keyof T, TFilterTypeConfig<T>>;
    primaryCtaText?: string;
    secondaryCtaText?: string;
    onApply: (selectedFilters: Partial<T>) => void;
    onClose: () => void;
    onClearAll?: () => void;
    onFilterTypeChange: (
        filterType: keyof T,
        selectedFilters: Partial<T>
    ) => void;
}
