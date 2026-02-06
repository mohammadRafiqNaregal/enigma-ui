import React, { useEffect } from "react";
import isEmpty from "lodash/isEmpty";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import Typography from "@components/typography/typography";
import { FilterModal } from "./filterModal";
import { IFilterOption, TFilterTypeConfig } from "./filterModal.types";
import {
    allFilterConfigMocks,
    checkboxFilterConfigMocks,
    customFilterConfigMocks,
    dateRangeFilterConfigMock,
    listFilterConfigMocks,
    listFilterOptionsMocks,
    radioFilterConfigMocks,
} from "./__mocks__/filterModal.mock";
import { DATE_FILTER_OPTIONS } from "./filterModal.constants";

const meta: Meta<typeof FilterModal> = {
    title: "Components/FilterModal",
    component: FilterModal,
};

export default meta;
interface ICheckboxFilters {
    status: IFilterOption[];
}

interface IRadioFilters {
    instrument: IFilterOption[];
}

interface IListFilters {
    stores: IFilterOption[];
}
interface IDateRangeFilter {
    dateRange: IFilterOption[];
}
interface IAllFilters {
    status: IFilterOption[];
    instrument: IFilterOption[];
    stores: IFilterOption[];
}

interface ICustomFilters {
    range: IFilterOption[];
}

type Story<T extends Record<keyof T, IFilterOption<string>[]>> = StoryObj<
    typeof FilterModal<T>
>;

export const CheckboxFilter: Story<ICheckboxFilters> = {
    args: {
        filterTypeConfig: checkboxFilterConfigMocks,
        selectedFilters: {},
    },
    render: (defaultArgs) => {
        const [args, updateArgs] = useArgs<typeof defaultArgs>();
        const onclose = () => {
            updateArgs({
                isOpen: !args.isOpen,
            });
        };
        return (
            <>
                <Typography.Text>
                    Please change the value of isOpen to true from the
                    playground
                </Typography.Text>
                <FilterModal<ICheckboxFilters>
                    {...args}
                    onClose={onclose}
                ></FilterModal>
            </>
        );
    },
};

export const RadioFilter: Story<IRadioFilters> = {
    args: {
        filterTypeConfig: radioFilterConfigMocks,
        selectedFilters: {},
    },
    render: (args) => {
        return (
            <>
                <Typography.Text>
                    Please change the value of isOpen to true from the
                    playground
                </Typography.Text>
                <FilterModal<IRadioFilters> {...args}></FilterModal>
            </>
        );
    },
};

export const ListFilter: Story<IListFilters> = {
    args: {
        isLoading: true,
        isOpen: false,
        filterTypeConfig: listFilterConfigMocks,
        selectedFilters: {},
    },
    render: (defaultArgs) => {
        const tokens = useEnigmaToken();
        const [args, updateArgs] = useArgs<typeof defaultArgs>();
        useEffect(() => {
            if (args.isOpen) {
                updateArgs({
                    isLoading: true,
                });
                const updatedFilterConfig = {
                    stores: {
                        key: "stores",
                        title: listFilterConfigMocks.stores.title,
                        type: listFilterConfigMocks.stores.type,
                        filterOptions: listFilterOptionsMocks(tokens),
                    } as TFilterTypeConfig<IListFilters>,
                };
                setTimeout(() => {
                    updateArgs({
                        isLoading: false,
                        filterTypeConfig: updatedFilterConfig,
                    });
                }, 1000);
            }
        }, [args.isOpen]);
        const onclose = () => {
            updateArgs({ isOpen: !args.isOpen });
        };
        return (
            <>
                <Typography.Text>
                    Please change the value of isOpen to true from the
                    playground
                </Typography.Text>
                <FilterModal<IListFilters>
                    {...args}
                    onClose={onclose}
                ></FilterModal>
            </>
        );
    },
};
export const AllFilter: Story<IAllFilters> = {
    args: {
        isLoading: false,
        isOpen: false,
        filterTypeConfig: allFilterConfigMocks,
        selectedFilters: {},
    },
    render: (defaultArgs) => {
        const tokens = useEnigmaToken();
        const [args, updateArgs] = useArgs<typeof defaultArgs>();
        useEffect(() => {
            if (args.defaultFilterType === "stores") {
                if (
                    args.filterTypeConfig.stores?.type === "list" &&
                    !isEmpty(args.filterTypeConfig.stores?.filterOptions)
                )
                    return;

                updateArgs({
                    isLoading: true,
                });
                const updatedFilterConfig = {
                    stores: {
                        key: "stores",
                        isRequired: true,
                        title: listFilterConfigMocks.stores.title,
                        type: listFilterConfigMocks.stores.type,
                        filterOptions: listFilterOptionsMocks(tokens),
                    } as TFilterTypeConfig<IAllFilters>,
                };
                setTimeout(() => {
                    updateArgs({
                        isLoading: false,
                        filterTypeConfig: {
                            ...args.filterTypeConfig,
                            ...updatedFilterConfig,
                        },
                    });
                }, 1000);
            }
        }, [args.defaultFilterType]);
        const onclose = () => {
            updateArgs({
                isOpen: !args.isOpen,
                defaultFilterType: "instrument",
            });
        };
        const onFilterTypeChange = (param) => {
            updateArgs({
                defaultFilterType: param,
            });
        };
        return (
            <>
                <Typography.Text>
                    Please change the value of isOpen to true from the
                    playground
                </Typography.Text>
                <FilterModal<IAllFilters>
                    {...args}
                    onClose={onclose}
                    onFilterTypeChange={onFilterTypeChange}
                ></FilterModal>
            </>
        );
    },
};

export const DateRangeFilter: Story<IDateRangeFilter> = {
    args: {
        filterTypeConfig: dateRangeFilterConfigMock,
        selectedFilters: {
            dateRange: [
                { ...DATE_FILTER_OPTIONS.yesterday, rangeType: "yesterday" },
            ],
        },
    },
    render: (args) => {
        return (
            <>
                <Typography.Text>
                    Please change the value of isOpen to true from the
                    playground
                </Typography.Text>
                <FilterModal<IDateRangeFilter> {...args}></FilterModal>
            </>
        );
    },
};

export const CustomFilter: Story<ICustomFilters> = {
    args: {
        mode: "multiple",
        filterTypeConfig: customFilterConfigMocks,
        selectedFilters: {
            range: [
                { key: "from", title: "From", value: "20" },
                { key: "to", title: "To", value: "50" },
            ],
        },
    },
    render: (defaultArgs) => {
        const [args, updateArgs] = useArgs<typeof defaultArgs>();
        const onclose = () => {
            updateArgs({
                isOpen: !args.isOpen,
                filterTypeConfig: customFilterConfigMocks,
            });
        };
        return (
            <>
                <Typography.Text>
                    Please change the value of isOpen to true from the
                    playground
                </Typography.Text>
                <FilterModal<ICustomFilters>
                    {...args}
                    onClose={onclose}
                ></FilterModal>
            </>
        );
    },
};
