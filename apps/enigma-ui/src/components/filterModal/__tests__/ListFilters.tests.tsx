import React from "react";
import { render, fireEvent } from "@testing-library/react";
import { FILTER_MODAL_DATA_IDS } from "../filterModal.constants";
import ListFilters, { IListFiltersProps } from "../components/ListFilters";
import { IFilterOption } from "../filterModal.types";

interface IMockFilters {
    mock1: IFilterOption[];
    mock2: IFilterOption[];
    mock3: IFilterOption[];
}

const mockProps: IListFiltersProps<IMockFilters> = {
    isSingleFilterMode: false,
    childFilters: ["mock3"],
    filterOptions: [
        {
            key: "1",
            value: "option1",
            searchText: "Option 1",
            title: "Option 1",
        },
        {
            key: "2",
            value: "option2",
            searchText: "Option 2",
            title: "Option 2",
        },
        {
            key: "3",
            value: "option3",
            title: "Option 3",
            isDisabled: () => true,
        },
    ],
    selectedFilterType: "mock1",
    selectedFilters: {},
    setSelectedFilters: jest.fn(),
};

const renderComponent = (
    props: Partial<IListFiltersProps<IMockFilters>> = {}
) => {
    return render(<ListFilters {...mockProps} {...props} />);
};

describe("Filter Modal: ListFilters", () => {
    test("renders the component with default props", () => {
        const { getByTestId, getByPlaceholderText } = renderComponent();

        expect(
            getByPlaceholderText("Search by Name or ID")
        ).toBeInTheDocument();
        expect(
            getByTestId(FILTER_MODAL_DATA_IDS.AUTOCOMPLETE_WRAPPER)
        ).toBeInTheDocument();
    });

    test("filters options based on search input", () => {
        const { getByPlaceholderText, getAllByTestId } = renderComponent();
        const searchInput = getByPlaceholderText("Search by Name or ID");
        fireEvent.change(searchInput, { target: { value: "Option 1" } });
        const options = getAllByTestId(
            FILTER_MODAL_DATA_IDS.AUTOCOMPLETE_OPTION
        );
        expect(options.length).toBe(1);
        expect(options[0]).toHaveTextContent("Option 1");
    });

    test("selecting an option updates the selected filters for isSingleFilterMode = true", () => {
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
        const option = getAllByTestId(
            FILTER_MODAL_DATA_IDS.AUTOCOMPLETE_INPUT
        )[0];
        fireEvent.click(option);
        expect(mockProps.setSelectedFilters).toHaveBeenCalledWith({
            mock1: [mockProps.filterOptions[0]],
        });
    });

    test("selecting an option updates the selected filters for mode = multiple", () => {
        const { getAllByTestId } = renderComponent({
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
        const option = getAllByTestId(
            FILTER_MODAL_DATA_IDS.AUTOCOMPLETE_INPUT
        )[1];
        fireEvent.click(option);
        expect(mockProps.setSelectedFilters).toHaveBeenCalledWith({
            mock1: [
                {
                    key: "1",
                    value: "option1",
                    title: "Option 1",
                },
                mockProps.filterOptions[1],
            ],
        });
    });

    test("selecting an option updates the selected filters for mode = single", () => {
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
        const option = getAllByTestId(
            FILTER_MODAL_DATA_IDS.AUTOCOMPLETE_INPUT
        )[1];
        fireEvent.click(option);
        expect(mockProps.setSelectedFilters).toHaveBeenCalledWith({
            mock1: [mockProps.filterOptions[1]],
        });
    });

    test("removes selected option if clicked again, in single mode", () => {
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
        const option = getAllByTestId(
            FILTER_MODAL_DATA_IDS.AUTOCOMPLETE_INPUT
        )[0];
        fireEvent.click(option);
        expect(mockProps.setSelectedFilters).toHaveBeenCalledWith({
            mock1: [],
        });
    });
    test("removes selected option if clicked again, in single mode", () => {
        const { getAllByTestId } = renderComponent({
            mode: "multiple",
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
        const option = getAllByTestId(
            FILTER_MODAL_DATA_IDS.AUTOCOMPLETE_INPUT
        )[0];
        fireEvent.click(option);
        expect(mockProps.setSelectedFilters).toHaveBeenCalledWith({
            mock1: [],
        });
    });

    test("renders 'NOT FOUND' if no filter options are present", () => {
        const { getByTestId } = renderComponent({
            filterOptions: undefined,
            childFilters: undefined,
        });
        expect(
            getByTestId(FILTER_MODAL_DATA_IDS.AUTOCOMPLETE_NOT_FOUND_WRAPPER)
        ).toBeInTheDocument();
    });

    test("renders 'NOT FOUND' based on search input", () => {
        const { getByPlaceholderText, getByTestId } = renderComponent();
        const searchInput = getByPlaceholderText("Search by Name or ID");
        fireEvent.change(searchInput, { target: { value: "abc" } });
        expect(
            getByTestId(FILTER_MODAL_DATA_IDS.AUTOCOMPLETE_NOT_FOUND_WRAPPER)
        ).toBeInTheDocument();
    });
});
