import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Col, Row } from "antd";
import { Checkbox } from "@components/checkbox";
import { Toast } from "@components/toast";
import Typography from "@components/typography/typography";
import { ThemeProvider } from "@providers/themeProvider";
import { IDeveloper, useTableMock } from "./mocks/useTableMock";
import Table from "./table";
import { ITableProps } from "./table.types";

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
}: {
    hasHiddenColumns?: boolean;
    hasPagination?: boolean;
    height?: number;
    stickyHeader?: boolean;
} & Pick<
    ITableProps<IDeveloper>,
    "scrollable" | "rowHeight" | "onRowClick" | "emptyView"
>) {
    const {
        isLoading,
        developers,
        columns,
        updateHiddenColumns,
        hiddenColumns,
        pagination,
        onPageChange,
    } = useTableMock();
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
