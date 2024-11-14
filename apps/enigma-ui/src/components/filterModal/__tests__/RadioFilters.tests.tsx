import React from "react";
import { render, fireEvent } from "@testing-library/react";
import { FILTER_MODAL_DATA_IDS } from "../filterModal.constants";
import RadioFilters, { IRadioFiltersProps } from "../components/RadioFilters";
import { IFilterOption } from "../filterModal.types";

interface IMockFilters {
    mock1: IFilterOption[];
    mock2: IFilterOption[];
}

const mockProps: IRadioFiltersProps<IMockFilters> = {
    isSingleFilterMode: false,
    filterOptions: [
        { key: "1", value: "option1", title: "Option 1" },
        { key: "2", value: "option2", title: "Option 2" },
        { key: "3", value: "option3", title: "Option 3", isDisabled: true },
    ],
    selectedFilterType: "mock1",
    selectedFilters: {},
    setSelectedFilters: jest.fn(),
};

const renderComponent = (
    props: Partial<IRadioFiltersProps<IMockFilters>> = {}
) => {
    return render(<RadioFilters {...mockProps} {...props} />);
};

describe("Filter Modal: RadioFilters", () => {
    test("renders the component with default props", () => {
        const { getByTestId } = renderComponent();
        expect(
            getByTestId(FILTER_MODAL_DATA_IDS.RADIO_GROUP)
        ).toBeInTheDocument();
    });
    test("renders the component with selected option", () => {
        const { getByTestId } = renderComponent({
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
        const radioOption = getByTestId(FILTER_MODAL_DATA_IDS.RADIO_GROUP);
        expect(radioOption).toHaveTextContent("Option 1");
    });
    test("selecting a radio updates the selected filters, same as Chip", () => {
        const { getAllByTestId } = renderComponent();
        const checkboxInput = getAllByTestId(
            FILTER_MODAL_DATA_IDS.RADIO_INPUT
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
        const option = getAllByTestId(FILTER_MODAL_DATA_IDS.RADIO_OPTION)[1];
        fireEvent.click(option);
        expect(mockProps.setSelectedFilters).toHaveBeenCalledWith({
            mock1: [mockProps.filterOptions[1]],
        });
    });
});
