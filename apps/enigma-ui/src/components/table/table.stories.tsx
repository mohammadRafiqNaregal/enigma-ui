import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Col, Row } from "antd";
import { ThemeProvider } from "@providers/themeProvider";
import { Checkbox } from "@components/checkbox";
import { Toast } from "@components/toast";
import Typography from "@components/typography/typography";
import { IDeveloper, useTableMock } from "./mocks/useTableMock.mock";
import Table from "./table";
import {
    Direction,
    ITableColumn,
    ITableProps,
    RowSelectionType,
} from "./table.types";

const meta: Meta<typeof Table> = {
    title: "Components/Table",
    component: Table,
};

export default meta;
type Story = StoryObj<typeof Table>;

function MockStory({
    scrollable,
    hasHiddenColumns,
    rowHeight,
    onRowClick,
    hasPagination,
    emptyView,
    height,
    stickyHeader,
    onSort,
    selectionMode,
    isPinned,
    onSelectionChange,
    getCheckBoxState,
    showPageSizeChanger = false,
}: {
    hasHiddenColumns?: boolean;
    hasPagination?: boolean;
    isPinned?: boolean;
    height?: number;
    stickyHeader?: boolean;
    onSort?: (
        data: IDeveloper[],
        column: ITableColumn<IDeveloper>,
        direction: Direction
    ) => IDeveloper[];
    enableMultiRowSelection?: boolean;
    showPageSizeChanger?: boolean;
} & Pick<
    ITableProps<IDeveloper>,
    | "scrollable"
    | "rowHeight"
    | "onRowClick"
    | "emptyView"
    | "selectionMode"
    | "onSelectionChange"
    | "getCheckBoxState"
>) {
    const {
        isLoading,
        developers,
        columns,
        updateHiddenColumns,
        hiddenColumns,
        pagination,
        onPageChange,
        handleSort,
    } = useTableMock(10, onSort);

    const paginationWithSizeChanger = pagination
        ? { ...pagination, showSizeChanger: showPageSizeChanger }
        : undefined;

    if (isPinned || scrollable) {
        columns[0].width = 60; // Less than min width, coerced to TABLE_COL_MIN_WIDTH
        columns[2].width = 300;
        columns[3].width = 300;
        columns[columns.length - 1].width = 200;
    }

    return (
        <ThemeProvider>
            {hasHiddenColumns && (
                <>
                    <Typography.Title>Hide Columns</Typography.Title>
                    <Row>
                        {columns.map((column) => (
                            <Col span={2} key={column.id}>
                                <Checkbox
                                    value={column.id}
                                    onChange={() =>
                                        updateHiddenColumns(column.id)
                                    }
                                >
                                    {column.id}
                                </Checkbox>
                            </Col>
                        ))}
                    </Row>
                    <br />
                </>
            )}
            <Table<IDeveloper>
                columns={columns}
                isLoading={isLoading}
                data={emptyView ? [] : developers}
                rowUniqueKey="id"
                scrollable={scrollable}
                hideColumns={hiddenColumns}
                pinColumns={isPinned ? { left: 2, right: 2 } : undefined}
                rowHeight={rowHeight}
                onRowClick={onRowClick}
                emptyView={emptyView}
                {...(hasPagination && {
                    pagination: paginationWithSizeChanger,
                    onPageChange,
                })}
                height={height}
                stickyHeader={stickyHeader}
                onSort={handleSort}
                selectionMode={selectionMode}
                onSelectionChange={onSelectionChange}
                getCheckBoxState={getCheckBoxState}
            />
        </ThemeProvider>
    );
}

export const Primary: Story = {
    render: () => <MockStory scrollable={false} />,
};

export const Scrollable: Story = {
    render: () => <MockStory scrollable />,
};

export const PinColumns: Story = {
    render: () => <MockStory selectionMode={RowSelectionType.MULTI} isPinned />,
};

export const HideColumns: Story = {
    render: () => <MockStory hasHiddenColumns />,
};

export const CustomRowHeight: Story = {
    render: () => <MockStory rowHeight={70} />,
};

export const RowClick: Story = {
    render: () => (
        <MockStory
            onRowClick={(developer) =>
                Toast.info({
                    content: `Row clicked: ${developer.name}`,
                })
            }
        />
    ),
};

export const Pagination: Story = {
    render: () => <MockStory hasPagination />,
};

export const PaginationWithPageSizeChanger: Story = {
    render: () => <MockStory hasPagination showPageSizeChanger />,
};

export const NoData: Story = {
    render: () => (
        <MockStory
            emptyView={{
                text: "No developer found",
            }}
        />
    ),
};

export const FixedHeight: Story = {
    render: () => (
        <>
            <Typography.Text style={{ margin: "2px" }}>
                Fixed Header
            </Typography.Text>
            <MockStory scrollable height={300} stickyHeader />
            <br />
            <Typography.Text style={{ margin: "2px" }}>
                Default Header
            </Typography.Text>
            <MockStory scrollable height={300} />
        </>
    ),
};

export const SortableTable: Story = {
    render: () => {
        const onSort = (
            data: IDeveloper[],
            column: ITableColumn<IDeveloper>,
            direction: Direction
        ) => {
            const sorter = (a, b) => {
                if (typeof a[param] === "string")
                    return a[param].localeCompare(b[param]);
                return a[param] - b[param];
            };

            const param = column.dataKey || column.id;

            return direction == "asc"
                ? [...data].sort(sorter)
                : [...data].sort((a, b) => sorter(b, a));
        };
        return <MockStory hasPagination onSort={onSort} />;
    },
};

export const RowSelection: Story = {
    render: () => {
        const [selected, setSelected] = useState<string[]>([]);

        const getCheckBoxState = (data: IDeveloper) => {
            if (data?.id % 2 === 0)
                return {
                    isSelected: true,
                    isDisabled: false,
                };
            return {
                isSelected: false,
                isDisabled: true,
            };
        };

        return (
            <>
                <div>
                    <Typography.Text style={{ margin: "2px" }}>
                        Multi Row Selection: {selected.join(", ")}
                    </Typography.Text>

                    <MockStory
                        onSelectionChange={(_selected) => {
                            setSelected(_selected);
                        }}
                        hasPagination
                        selectionMode={RowSelectionType.MULTI}
                    />
                </div>

                <div style={{ margin: "2rem 0" }}>
                    <Typography.Text style={{ margin: "2px" }}>
                        Setting Inital States for checkboxes
                    </Typography.Text>
                    <MockStory
                        selectionMode={RowSelectionType.MULTI}
                        getCheckBoxState={getCheckBoxState}
                    />
                </div>
            </>
        );
    },
};
