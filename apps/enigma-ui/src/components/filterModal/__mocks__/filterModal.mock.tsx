import React from "react";
import { EnigmaTokens } from "@type/tokens";
import { Input } from "@components/input";
import { IFilterOption, TFilterTypeConfig } from "../filterModal.types";

export const checkboxFilterConfigMocks: Record<
    "status",
    TFilterTypeConfig<{ status: IFilterOption[] }>
> = {
    status: {
        key: "status",
        title: "Status",
        mode: "multiple",
        type: "checkbox",
        showSelectAll: true,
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
};

export const radioFilterConfigMocks: Record<
    "instrument",
    TFilterTypeConfig<{ instrument: IFilterOption[] }>
> = {
    instrument: {
        key: "instrument",
        title: "Payment Mode",
        type: "radio",
        filterOptions: [
            {
                key: "creditCard",
                title: "Credit Card",
                value: "creditCard",
                isDisabled: false,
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
};

export const listFilterOptionsMocks: (
    tokens: EnigmaTokens
) => IFilterOption[] = (tokens) => [
    {
        key: "store1",
        title: (
            <div style={{ flex: 1 }}>
                Store 1
                <div
                    style={{
                        fontSize: 12,
                        color: tokens.color.text.textSecondary,
                    }}
                >
                    Store Name
                </div>
            </div>
        ),
        searchText: "store 1",
        value: "store1",
        isDisabled: () => false,
    },

    ...Array.from({ length: 14 }, (_, i) => ({
        key: `store${i + 2}`,
        title: `Store ${i + 2}`,
        searchText: `store ${i + 2}`,
        value: `store${i + 2}`,
        isDisabled: () => i === 0,
    })),
];

export const listFilterConfigMocks: Record<
    "stores",
    TFilterTypeConfig<{ stores: IFilterOption[] }>
> = {
    stores: {
        key: "stores",
        title: "Stores",
        type: "list",
        filterOptions: [],
    },
};

export const dateRangeFilterConfigMock: Record<
    "dateRange",
    TFilterTypeConfig<{ dateRange: IFilterOption[] }>
> = {
    dateRange: {
        key: "dateRange",
        title: "Duration",
        type: "dateRange",
        showTimePicker: true,
        isRequired: true,
        disabledQuickFilters: ["tomorrow", "yesterday", "past6months"],
    },
};
export interface IAllFilters {
    status: IFilterOption[];
    instrument: IFilterOption[];
    stores: IFilterOption[];
}

export const allFilterConfigMocks: Record<
    keyof IAllFilters,
    TFilterTypeConfig<IAllFilters>
> = {
    instrument: {
        // isDisabled: () => ({ value: true, reason: "test" }),
        key: "instrument",
        title: "Payment Mode",
        isRequired: true,
        type: "radio",
        filterOptions: [
            {
                key: "creditCard",
                title: "Credit Card",
                value: "creditCard",
                isDisabled: false,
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
    status: {
        key: "status",
        title: "Status",
        mode: "single",
        isRequired: true,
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
        isRequired: true,
        key: "stores",
        title: "Stores",
        type: "list",
        filterOptions: [],
    },
    ...dateRangeFilterConfigMock,
};

export const customFilterConfigMocks: Record<
    "range",
    TFilterTypeConfig<{ range: IFilterOption[] }>
> = {
    range: {
        key: "range",
        title: "Range Select",
        type: "custom",
        customFilterRenderer: (props) => {
            const { selectedFilters, setSelectedFilters } = props;
            const _handleOnChange = (rangeType: "from" | "to", val: string) => {
                setSelectedFilters({
                    range: [
                        {
                            key: "from",
                            title: "From",
                            value:
                                rangeType === "from"
                                    ? val
                                    : (selectedFilters.range?.[0]
                                          .value as string),
                        },
                        {
                            key: "to",
                            title: "To",
                            value:
                                rangeType === "to"
                                    ? val
                                    : (selectedFilters.range?.[1]
                                          .value as string),
                        },
                    ],
                });
            };
            return (
                <div
                    style={{
                        padding: "20px",
                        display: "flex",
                        width: "100%",
                        flexDirection: "column",
                        boxSizing: "border-box",
                    }}
                >
                    <Input
                        label="From"
                        placeholder="Enter Number"
                        defaultValue={selectedFilters.range?.[0].value}
                        onChange={(ev) =>
                            _handleOnChange("from", ev.target.value)
                        }
                        style={{ marginBottom: "20px" }}
                    />
                    <Input
                        label="To"
                        placeholder="Enter Number"
                        defaultValue={selectedFilters.range?.[1].value}
                        onChange={(ev) =>
                            _handleOnChange("to", ev.target.value)
                        }
                    />
                </div>
            );
        },
    },
};
