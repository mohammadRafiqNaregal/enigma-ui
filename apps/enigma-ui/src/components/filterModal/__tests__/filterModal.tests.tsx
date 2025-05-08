import React from "react";
import { fireEvent, render, waitFor } from "@testing-library/react";
import { mockBrowserWindow } from "@utils/testUtils";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { baseTokens } from "@constants/tokens";
import { FilterModal } from "../filterModal";
import { FILTER_MODAL_DATA_IDS } from "../filterModal.constants";
import {
    IAllFilters,
    listFilterOptionsMocks,
} from "../__mocks__/filterModal.mock";
import {
    FilterTypes,
    IFilterModalProps,
    IFilterOption,
} from "../filterModal.types";

const { getDesignToken } = useEnigmaToken;

interface IMockFilters extends IAllFilters {
    emptyOption: IFilterOption[];
    menuDisabled: IFilterOption[];
    customRendererWithElem: IFilterOption[];
    customRendererWithoutElem: IFilterOption[];
    dateRange: IFilterOption[];
}

const mockProps: IFilterModalProps<IMockFilters> = {
    isOpen: true,
    isLoading: false,
    mode: "multiple",
    selectedFilters: {},
    defaultFilterType: "status",
    filterTypeConfig: {
        instrument: {
            key: "instrument",
            title: "Payment Mode",
            type: "radio",
            filterOptions: [
                {
                    key: "creditCard",
                    title: "Credit Card",
                    value: "creditCard",
                    isDisabled: true,
                },
                {
                    key: "debitCard",
                    title: "Debit Card",
                    value: "debitCard",
                    isDisabled: false,
                },
                {
                    key: "account",
                    title: "UPI",
                    value: "account",
                    isDisabled: false,
                },
                {
                    key: "netBanking",
                    title: "Net Banking",
                    value: "netBanking",
                    isDisabled: false,
                },
            ],
        },
        dateRange: {
            key: "dateRange",
            title: "Duration",
            type: "dateRange",
            showTimePicker: true,
            filterOptions: [
                {
                    value: "past6months",
                    key: "past6months",
                    title: "Past 6 Months",
                },
                {
                    value: "past3months",
                    key: "past3months",
                    title: "Past 3 Months",
                },
                { value: "month", key: "month", title: "This Month" },
                { value: "week", key: "week", title: "This Week" },
                { value: "yesterday", key: "yesterday", title: "Yesterday" },
                { value: "today", key: "today", title: "Today" },
                { value: "tomorrow", key: "tomorrow", title: "Tomorrow" },
                { value: "custom", key: "custom", title: "Custom" },
            ],
        },
        status: {
            key: "status",
            title: "Status",
            mode: "single",
            type: "checkbox",
            filterOptions: [
                {
                    key: "completed",
                    title: "Completed",
                    value: "completed",
                    isDisabled: false,
                },
                {
                    key: "pending",
                    title: "Pending",
                    value: "pending",
                    isDisabled: false,
                },
                {
                    key: "failed",
                    title: "Failed",
                    value: "failed",
                    isDisabled: false,
                },
                {
                    key: "cancelled",
                    title: "Cancelled",
                    value: "cancelled",
                    isDisabled: false,
                },
            ],
        },
        stores: {
            key: "stores",
            title: "Stores",
            type: "list",
            filterOptions: listFilterOptionsMocks(getDesignToken()),
        },
        emptyOption: {
            key: "emptyOption",
            title: "EmptyOption",
            type: "checkbox",
            mode: "multiple",
            showSelectAll: false,
            isDisabled: jest.fn().mockReturnValue({ value: false, reason: "" }),
            filterOptions: [],
        },
        menuDisabled: {
            key: "menuDisabled",
            title: "MenuDisabled",
            type: "checkbox",
            isDisabled: () => ({ value: true, reason: "Test" }),
            filterOptions: [],
        },
        customRendererWithElem: {
            key: "customRendererWithElem",
            title: "customRendererWithElem",
            type: "custom",
            isDisabled: jest
                .fn()
                .mockReturnValue({ value: true, reason: "Test" }),
            customFilterRenderer: () => (
                <div data-testid="CUSTOM_RENDERER">Custom Render</div>
            ),
        },
        customRendererWithoutElem: {
            key: "customRendererWithoutElem",
            title: "customRendererWithoutElem",
            type: "custom",
            isDisabled: jest
                .fn()
                .mockReturnValue({ value: true, reason: "Test" }),
        },
    },
    onApply: jest.fn(),
    onClose: jest.fn(),
    onFilterTypeChange: jest.fn(),
};

const mockPropsWithSelectedFilters: IFilterModalProps<IMockFilters> = {
    ...mockProps,
    selectedFilters: {
        stores: [
            {
                key: "store4",
                title: "Store 4",
                searchText: "store 4",
                value: "store4",
                isDisabled: () => false,
            },
        ],
        status: [
            {
                key: "completed",
                title: "Completed",
                value: "COMPLETED",
                isDisabled: false,
            },
            {
                key: "pending",
                title: "Pending",
                value: "PENDING",
                isDisabled: false,
            },
        ],
    },
};

describe("FilterModal", () => {
    beforeEach(() => {
        jest.resetAllMocks();
        mockBrowserWindow();
    });

    test("should render FilterModal when isOpen is true", () => {
        const { getByTestId } = render(<FilterModal {...mockProps} />);

        const FilterTitle = getByTestId(FILTER_MODAL_DATA_IDS.TITLE);

        expect(FilterTitle).toBeInTheDocument();
    });

    test("should call onClose on click of cross icon", () => {
        const { getByTestId } = render(<FilterModal {...mockProps} />);

        fireEvent.click(getByTestId(FILTER_MODAL_DATA_IDS.CROSS_BUTTON));
        expect(mockProps.onClose).toHaveBeenCalled();
    });

    test("should return empty object after clear all is clicked", () => {
        const { getByTestId } = render(
            <FilterModal {...mockPropsWithSelectedFilters} />
        );
        const clearAllButton = getByTestId(
            FILTER_MODAL_DATA_IDS.CLEAR_ALL_BUTTON
        );
        const applyButton = getByTestId(FILTER_MODAL_DATA_IDS.APPLY_BUTTON);

        fireEvent.click(clearAllButton);
        fireEvent.click(applyButton);
        expect(mockPropsWithSelectedFilters.onApply).toHaveBeenCalledWith({});
    });

    test("handles active filter type change", () => {
        const { onFilterTypeChange, filterTypeConfig } = mockProps;

        const filterItemsArr = Object.values(filterTypeConfig);

        const { getByTestId, getAllByTestId, rerender } = render(
            <FilterModal {...mockProps} defaultFilterType={undefined} />
        );

        const defaultFilterType = getByTestId(
            FILTER_MODAL_DATA_IDS.ACTIVE_FILTER_TYPE
        );
        // On Change from undefined to A
        expect(defaultFilterType).toContainHTML(filterItemsArr[0].title);

        // On Change from A to B
        rerender(
            <FilterModal
                {...mockProps}
                defaultFilterType={filterItemsArr[0].key}
            />
        );

        const filterType2 = getAllByTestId(
            FILTER_MODAL_DATA_IDS.FILTER_TYPE_TITLE
        )[1];

        fireEvent.click(filterType2);
        expect(onFilterTypeChange).toHaveBeenCalledWith(
            filterItemsArr[1].key,
            {}
        );
    });

    const childElem: {
        filterType: (typeof FilterTypes)[keyof typeof FilterTypes];
        defaultFilterType: keyof IMockFilters;
        identifier: string;
    }[] = [
        {
            filterType: "checkbox",
            defaultFilterType: "status",
            identifier: FILTER_MODAL_DATA_IDS.CHECKBOX_GROUP,
        },
        {
            filterType: "radio",
            defaultFilterType: "instrument",
            identifier: FILTER_MODAL_DATA_IDS.RADIO_GROUP,
        },
        {
            filterType: "list",
            defaultFilterType: "stores",
            identifier: FILTER_MODAL_DATA_IDS.AUTOCOMPLETE_WRAPPER,
        },
        {
            filterType: "custom",
            defaultFilterType: "customRendererWithElem",
            identifier: "CUSTOM_RENDERER",
        },
    ];

    test.each(childElem)(
        `renders Child component based on filter type - $filterType`,
        async ({ defaultFilterType, identifier }) => {
            const { getByTestId, rerender } = render(
                <FilterModal {...mockProps} isOpen={false} />
            );
            rerender(
                <FilterModal
                    {...mockProps}
                    isOpen
                    defaultFilterType={defaultFilterType}
                />
            );
            await waitFor(() => {
                const childComponent = getByTestId(identifier);
                expect(childComponent).toBeInTheDocument();
            });
        }
    );

    test("renders loader when isLoading is true", () => {
        const { getByTestId } = render(
            <FilterModal {...mockProps} isLoading defaultFilterType="stores" />
        );

        expect(
            getByTestId(FILTER_MODAL_DATA_IDS.LOADING_WRAPPER)
        ).toBeInTheDocument();
    });

    test('renders "Unable to Load" when filterOptions is empty', () => {
        const { getByTestId } = render(
            <FilterModal {...mockProps} defaultFilterType="emptyOption" />
        );

        expect(
            getByTestId(FILTER_MODAL_DATA_IDS.NO_RESULT_WRAPPER)
        ).toBeInTheDocument();
    });

    test("renders disabled Menu Item when disabled", () => {
        const { getByText } = render(
            <FilterModal {...mockProps} defaultFilterType="status" />
        );

        expect(getByText("MenuDisabled").closest("li")).toHaveStyle({
            "background-color": baseTokens.color.bg.surface.surfaceDisabled,
            "color": baseTokens.color.text.textDisabled,
            "cursor": "not-allowed",
        });
    });
    test("renders nothing for custom filter if customRenderer in not passed", () => {
        const { getByTestId } = render(
            <FilterModal
                {...mockProps}
                defaultFilterType="customRendererWithoutElem"
            />
        );

        expect(
            getByTestId(FILTER_MODAL_DATA_IDS.CUSTOM_RENDERER_WRAPPER)
        ).toBeEmptyDOMElement();
    });
    test("renders active element in List type filter", () => {
        const { getByText } = render(
            <FilterModal
                {...mockProps}
                selectedFilters={{
                    stores: [
                        {
                            key: "store4",
                            title: "Store 4",
                            value: "store4",
                        },
                    ],
                }}
                defaultFilterType="stores"
            />
        );

        const activeListItem = getByText("Store 4").closest("li");

        expect(activeListItem).toHaveStyle({
            "background-color": baseTokens.color.bg.surface.surfacePrimary,
        });
    });
});
