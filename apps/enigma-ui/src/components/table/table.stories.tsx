import React from "react";
import { css } from "@emotion/css";
import type { Meta, StoryObj } from "@storybook/react";
import { RowSelectionState } from "@tanstack/react-table";
import { Col, Row } from "antd";
import { Checkbox } from "@components/checkbox";
import { Toast } from "@components/toast";
import Typography from "@components/typography/typography";
import { ThemeProvider } from "@providers/themeProvider";
import { IDeveloper, useTableMock } from "./mocks/useTableMock";
import Table from "./table";
import {
    Direction,
    ITableColumn,
    ITableProps,
    RowSelectionType,
} from "./table.types";

const meta: Meta<typeof Table> = {
    title: "Table",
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
    onSelectionChange,
    getCheckBoxState,
}: {
    hasHiddenColumns?: boolean;
    hasPagination?: boolean;
    height?: number;
    stickyHeader?: boolean;
    onSort?: (
        data: IDeveloper[],
        column: ITableColumn<IDeveloper>,
        direction: Direction
    ) => IDeveloper[];
    enableMultiRowSelection?: boolean;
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
                rowHeight={rowHeight}
                onRowClick={onRowClick}
                emptyView={emptyView}
                {...(hasPagination && { pagination, onPageChange })}
                height={height}
                stickyHeader={stickyHeader}
                onSort={handleSort}
                selectionMode={selectionMode}
                onSelectionChange={onSelectionChange}
                getCheckBoxState={getCheckBoxState}
                columnClassName={css`
                    ${scrollable ? "min-width:18rem;" : ""}
                `}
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
                    message: `Row clicked: ${developer.name}`,
                })
            }
        />
    ),
};

export const Pagination: Story = {
    render: () => <MockStory hasPagination />,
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
            const param = column?.dataKey || column.id;
            return direction == "asc"
                ? [...data].sort(function (a, b) {
                      return a[param]
                          .toString()
                          .localeCompare(b[param].toString());
                  })
                : [...data].sort(function (a, b) {
                      return (
                          a[param]
                              .toString()
                              .localeCompare(b[param].toString()) * -1
                      );
                  });
        };
        return <MockStory scrollable={false} onSort={onSort} />;
    },
};

export const RowSelection: Story = {
    render: () => {
        const onSelectionChange = (
            data: string[],
            action?: RowSelectionState[]
        ) => {
            let message = `Change in selected rows, selected_rows:[ ${data} ]    `;
            if (action && action.length == 1) {
                const [[actionRow, actionValue]] = Object.entries(action[0]);
                message += `
                    Action: Row with id ${actionRow} is ${actionValue ? "selected" : "deselcted"}`;
            }
            Toast.info({
                message: message,
            });
        };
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
                <Typography.Text style={{ margin: "2px" }}>
                    Multi Row Selection
                </Typography.Text>
                <MockStory
                    onSelectionChange={onSelectionChange}
                    selectionMode={RowSelectionType.MULTI}
                />
                <Typography.Text style={{ margin: "2px" }}>
                    Setting Inital States for checkboxes
                </Typography.Text>
                <MockStory
                    selectionMode={RowSelectionType.MULTI}
                    getCheckBoxState={getCheckBoxState}
                />
            </>
        );
    },
};
