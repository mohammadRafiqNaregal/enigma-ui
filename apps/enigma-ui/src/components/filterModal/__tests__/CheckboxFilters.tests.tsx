import React from "react";
import { render, fireEvent } from "@testing-library/react";
import { FILTER_MODAL_DATA_IDS } from "../filterModal.constants";
import CheckboxFilters, {
    ICheckboxFiltersProps,
} from "../components/CheckboxFilters";
import { IFilterOption } from "../filterModal.types";

interface IMockFilters {
    mock1: IFilterOption[];
    mock2: IFilterOption[];
}

const mockProps: ICheckboxFiltersProps<IMockFilters> = {
    isSingleFilterMode: false,
    filterOptions: [
        { key: "1", value: "option1", title: "Option 1" },
        { key: "2", value: "option2", title: "Option 2" },
        { key: "3", value: "option3", title: "Option 3", isDisabled: true },
    ],
    childFilters: [],
    selectedFilterType: "mock1",
    selectedFilters: {},
    setSelectedFilters: jest.fn(),
};

const renderComponent = (
    props: Partial<ICheckboxFiltersProps<IMockFilters>> = {}
) => {
    return render(<CheckboxFilters {...mockProps} {...props} />);
};

describe("Filter Modal: CheckboxFilters", () => {
    test('renders "Select All" checkbox when showSelectAll = true & mode = multiple', () => {
        const { getByTestId } = renderComponent({
            showSelectAll: true,
            mode: "multiple",
        });
        expect(
            getByTestId(FILTER_MODAL_DATA_IDS.CHECKBOX_SELECT_ALL)
        ).toBeInTheDocument();
    });

    test("selecting a checkbox updates the selected filters, same as Chip", () => {
        const { getAllByTestId } = renderComponent();
        const checkboxInput = getAllByTestId(
            FILTER_MODAL_DATA_IDS.CHECKBOX_INPUT
        )[0];
        fireEvent.click(checkboxInput);
        expect(mockProps.setSelectedFilters).toHaveBeenCalledWith({
            mock1: [mockProps.filterOptions[0]],
        });
    });

    test("returns only one selection when isSingleFilterMode is true", () => {
        const { getAllByTestId } = renderComponent({
            isSingleFilterMode: true,
            selectedFilters: {
                mock2: [
                    {
                        key: "1",
                        value: "option1",
                        title: "Option 1",
                    },
                ],
            },
        });
        const option = getAllByTestId(FILTER_MODAL_DATA_IDS.CHECKBOX_OPTION)[1];
        fireEvent.click(option);
        expect(mockProps.setSelectedFilters).toHaveBeenCalledWith({
            mock1: [mockProps.filterOptions[1]],
        });
    });

    test("returns empty object when all options are unselected", () => {
        const { getAllByTestId } = renderComponent({
            isSingleFilterMode: false,
            selectedFilters: {
                mock1: [
                    {
                        key: "1",
                        value: "option1",
                        title: "Option 1",
                    },
                ],
            },
        });
        const option = getAllByTestId(FILTER_MODAL_DATA_IDS.CHECKBOX_OPTION)[0];
        fireEvent.click(option);
        expect(mockProps.setSelectedFilters).toHaveBeenCalledWith({});
    });

    test('"Select All" checkbox selects all options', () => {
        const { getByTestId } = renderComponent({ showSelectAll: true });
        const selectAllCheckbox = getByTestId(
            FILTER_MODAL_DATA_IDS.CHECKBOX_SELECT_ALL
        );
        fireEvent.click(selectAllCheckbox);
        expect(mockProps.setSelectedFilters).toHaveBeenCalledWith({
            mock1: mockProps.filterOptions.filter((fil) => !fil.isDisabled),
        });
    });

    test('"Select All" checkbox deselects all options', () => {
        const { getByTestId } = renderComponent({
            showSelectAll: true,
            selectedFilters: {
                mock1: mockProps.filterOptions.filter((fil) => !fil.isDisabled),
            },
        });
        const selectAllCheckbox = getByTestId(
            FILTER_MODAL_DATA_IDS.CHECKBOX_SELECT_ALL
        );
        fireEvent.click(selectAllCheckbox);
        expect(mockProps.setSelectedFilters).toHaveBeenCalledWith({});
    });

    test("returns only one selected option if mode is single select", () => {
        const { getAllByTestId } = renderComponent({
            mode: "single",
            selectedFilters: {
                mock1: [
                    {
                        key: "1",
                        value: "option1",
                        title: "Option 1",
                    },
                ],
            },
        });
        const option = getAllByTestId(FILTER_MODAL_DATA_IDS.CHECKBOX_OPTION)[1];
        fireEvent.click(option);
        expect(mockProps.setSelectedFilters).toHaveBeenCalledWith({
            mock1: [mockProps.filterOptions[1]],
        });
    });
    test("returns empty object if mode is single select & option is unselected", () => {
        const { getAllByTestId } = renderComponent({
            mode: "single",
            selectedFilters: {
                mock1: [
                    {
                        key: "1",
                        value: "option1",
                        title: "Option 1",
                    },
                ],
            },
        });
        const option = getAllByTestId(FILTER_MODAL_DATA_IDS.CHECKBOX_OPTION)[0];
        fireEvent.click(option);
        expect(mockProps.setSelectedFilters).toHaveBeenCalledWith({});
    });
});
