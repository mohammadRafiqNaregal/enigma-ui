import React from "react";
import {
    fireEvent,
    render,
    renderHook,
    screen,
    waitFor,
} from "@testing-library/react";
import { ThemeProvider } from "@providers/themeProvider";
import { mockBrowserWindow } from "@utils/testUtils";
import {
    TABLE_COL_DEFAULT_WIDTH,
    TABLE_COL_MIN_WIDTH,
} from "@components/table/core/helpers/constants";
import { EMPTY_VIEW } from "../core/components/tableEmptyState";
import { IDeveloper, useTableMock } from "../mocks/useTableMock.mock";
import Table from "../table";
import { RowSelectionType } from "../table.types";

const TEST_ID = "table";
const SIZE_CHANGER_SELECTOR = ".ant-pagination-options-size-changer";

mockBrowserWindow();

describe("Default table", () => {
    test("renders Table", () => {
        const { result } = renderHook(() => useTableMock());
        render(
            <ThemeProvider>
                <Table<IDeveloper>
                    scrollable={false}
                    columns={result.current.columns}
                    data={result.current.developers}
                    rowUniqueKey="id"
                    data-testid={TEST_ID}
                />
            </ThemeProvider>
        );
        const tableElement = screen.getByTestId(TEST_ID);
        expect(tableElement).toBeInTheDocument();
    });
});

describe("Hidden columns", () => {
    test("hide table columns", () => {
        const { result } = renderHook(() => useTableMock());
        const hiddenColumn = {
            id: "zipcode",
            label: "Zipcode",
        };
        render(
            <ThemeProvider>
                <Table<IDeveloper>
                    scrollable={false}
                    columns={result.current.columns}
                    data={result.current.developers}
                    rowUniqueKey="id"
                    data-testid={TEST_ID}
                    hideColumns={[hiddenColumn.id]}
                />
            </ThemeProvider>
        );
        const tableElement = screen.getByTestId(TEST_ID);
        const headers = Array.from(tableElement.querySelectorAll("thead th"));
        const hiddenColumnRef = headers.find(
            (header) => header.textContent === hiddenColumn.label
        );
        expect(hiddenColumnRef).toBeFalsy();
    });
});

describe("Table states", () => {
    test("Scrollable Table", async () => {
        const { result } = renderHook(() => useTableMock());
        render(
            <ThemeProvider>
                <Table<IDeveloper>
                    scrollable
                    columns={result.current.columns}
                    data={result.current.developers}
                    rowUniqueKey="id"
                    data-testid={TEST_ID}
                />
            </ThemeProvider>
        );
        const tableElement = screen.getByTestId(TEST_ID);
        await waitFor(() => {
            expect(tableElement.parentElement).toHaveStyle({
                "overflow-x": "auto",
            });
        });
    });

    test("No data table", async () => {
        const { result } = renderHook(() => useTableMock());
        render(
            <ThemeProvider>
                <Table<IDeveloper>
                    scrollable
                    columns={result.current.columns}
                    data={[]}
                    rowUniqueKey="id"
                    data-testid={TEST_ID}
                />
            </ThemeProvider>
        );
        const emptyTableText = screen.getByText(EMPTY_VIEW.text);

        await waitFor(() => {
            expect(emptyTableText).toBeInTheDocument();
        });
    });

    test("loading table", async () => {
        const { result } = renderHook(() => useTableMock());
        const loaderTestId = "test-loader";
        render(
            <ThemeProvider>
                <Table<IDeveloper>
                    scrollable
                    columns={result.current.columns}
                    data={result.current.developers}
                    rowUniqueKey="id"
                    loader={<span data-testid={loaderTestId}></span>}
                    isLoading={true}
                    data-testid={TEST_ID}
                />
            </ThemeProvider>
        );
        const loaderElement = screen.getByTestId(loaderTestId);

        await waitFor(() => {
            expect(loaderElement).toBeInTheDocument();
        });
    });

    test("Fixed height of table", async () => {
        const { result } = renderHook(() => useTableMock());
        const { container } = render(
            <ThemeProvider>
                <Table<IDeveloper>
                    scrollable={false}
                    columns={result.current.columns}
                    data={result.current.developers}
                    rowUniqueKey="id"
                    data-testid={TEST_ID}
                    height={400}
                    wrapperClassName="wrapper"
                />
            </ThemeProvider>
        );
        const tableWrapper = container.getElementsByClassName("wrapper")[0];
        const style = window.getComputedStyle(tableWrapper);
        expect(style.height).toBe("400px");
    });

    test("Sticky Header", async () => {
        const { result } = renderHook(() => useTableMock());
        render(
            <ThemeProvider>
                <Table<IDeveloper>
                    scrollable={false}
                    columns={result.current.columns}
                    data={result.current.developers}
                    rowUniqueKey="id"
                    data-testid={TEST_ID}
                    height={300}
                    stickyHeader
                />
            </ThemeProvider>
        );
        const tableElement = screen.getByTestId(TEST_ID);
        const tHead = tableElement.querySelector("thead");
        const style = window.getComputedStyle(tHead as Element);
        await waitFor(() => {
            expect(style.position).toBe("sticky");
        });
    });
});

describe("Table handlers", () => {
    test("Row click", async () => {
        const { result } = renderHook(() => useTableMock());
        const rowClassName = "row-test";
        const handleRowClick = jest.fn();
        render(
            <ThemeProvider>
                <Table<IDeveloper>
                    scrollable
                    columns={result.current.columns}
                    data={result.current.developers}
                    rowUniqueKey="id"
                    data-testid={TEST_ID}
                    onRowClick={handleRowClick}
                    rowClassName={rowClassName}
                />
            </ThemeProvider>
        );

        const tableElement = screen.getByTestId(TEST_ID);

        await waitFor(() => {
            const dataRowElement = tableElement.querySelector("tbody tr");
            if (dataRowElement) {
                fireEvent.click(dataRowElement);
                expect(handleRowClick).toBeCalled();
            }
        });
    });
});

describe("Table Pagination", () => {
    test("renders table pages", async () => {
        const { result } = renderHook(() => useTableMock());
        const paginationClassName = "table-pagination-test";
        render(
            <ThemeProvider>
                <Table<IDeveloper>
                    scrollable={false}
                    columns={result.current.columns}
                    data={result.current.developers}
                    pagination={result.current.pagination}
                    rowUniqueKey="id"
                    data-testid={TEST_ID}
                    paginationClassName={paginationClassName}
                />
            </ThemeProvider>
        );
        const paginationElement = document.querySelector(
            `.${paginationClassName}`
        );
        await waitFor(() => {
            expect(paginationElement).toBeInTheDocument();
        });
    });

    test.each([
        {
            testName:
                "showSizeChanger not passed (default behavior - should be false)",
            showSizeChanger: undefined,
            paginationClassName: "table-pagination-size-changer-default",
            shouldShow: false,
        },
        {
            testName: "showSizeChanger={true} - size changer should be visible",
            showSizeChanger: true,
            paginationClassName: "table-pagination-size-changer-true",
            shouldShow: true,
        },
        {
            testName:
                "showSizeChanger={false} - size changer should not be visible",
            showSizeChanger: false,
            paginationClassName: "table-pagination-size-changer-false",
            shouldShow: false,
        },
    ])(
        "$testName",
        async ({ showSizeChanger, paginationClassName, shouldShow }) => {
            const { result } = renderHook(() => useTableMock());
            const paginationWithSizeChanger = result.current.pagination
                ? {
                      ...result.current.pagination,
                      showSizeChanger: showSizeChanger,
                  }
                : undefined;
            render(
                <ThemeProvider>
                    <Table<IDeveloper>
                        scrollable={false}
                        columns={result.current.columns}
                        data={result.current.developers}
                        pagination={paginationWithSizeChanger}
                        rowUniqueKey="id"
                        data-testid={TEST_ID}
                        paginationClassName={paginationClassName}
                    />
                </ThemeProvider>
            );
            const paginationElement = document.querySelector(
                `.${paginationClassName}`
            );
            await waitFor(() => {
                expect(paginationElement).toBeInTheDocument();
                const sizeChangerElement = paginationElement?.querySelector(
                    SIZE_CHANGER_SELECTOR
                );
                if (shouldShow) {
                    expect(sizeChangerElement).toBeInTheDocument();
                } else {
                    expect(sizeChangerElement).not.toBeInTheDocument();
                }
            });
        }
    );
});

describe("Table Sorting based on column", () => {
    test("onSort function called on clicking sorting icon", () => {
        const { result } = renderHook(() => useTableMock());
        const onSort = jest.fn();
        render(
            <ThemeProvider>
                <Table<IDeveloper>
                    scrollable
                    columns={result.current.columns}
                    data={result.current.developers}
                    rowUniqueKey="id"
                    data-testid={TEST_ID}
                    onSort={onSort}
                />
            </ThemeProvider>
        );
        const tableElement = screen.getByTestId(TEST_ID);
        const sortingIcon = tableElement.querySelector(
            `[aria-label='sorting-arrow']`
        );
        if (sortingIcon) fireEvent.click(sortingIcon);
        expect(onSort).toHaveBeenCalled();
    });
});

describe("Table Row Selection", () => {
    test("Multi-Row selection", () => {
        const { result } = renderHook(() => useTableMock());
        const onSelectionChange = jest.fn();
        render(
            <ThemeProvider>
                <Table<IDeveloper>
                    scrollable={false}
                    columns={result.current.columns}
                    data={result.current.developers}
                    pagination={result.current.pagination}
                    rowUniqueKey="id"
                    data-testid={TEST_ID}
                    onSelectionChange={onSelectionChange}
                    selectionMode={RowSelectionType.MULTI}
                />
            </ThemeProvider>
        );
        const tableElement = screen.getByTestId(TEST_ID);
        const checkBoxes = tableElement.querySelectorAll(
            "input[type=checkbox]"
        );
        if (checkBoxes) fireEvent.click(checkBoxes[1]);
        expect(onSelectionChange).toHaveBeenCalledWith(["1"], { "1": true });
        if (checkBoxes) fireEvent.click(checkBoxes[2]);
        expect(onSelectionChange).toHaveBeenCalledWith(
            ["1", "2"],

            {
                "2": true,
            }
        );
        expect(onSelectionChange).toHaveBeenCalledTimes(2);
    });
});

describe("Table Column Pinning", () => {
    test("columns are pinned on initialization", () => {
        const { result } = renderHook(() => useTableMock());
        const testWidth = 200;
        result.current.columns[0].width = testWidth;
        result.current.columns[1].width = testWidth;

        render(
            <ThemeProvider>
                <Table<IDeveloper>
                    scrollable={false}
                    columns={result.current.columns}
                    data={result.current.developers}
                    pagination={result.current.pagination}
                    rowUniqueKey="id"
                    data-testid={TEST_ID}
                    selectionMode={RowSelectionType.MULTI} // Test with selection enabled so we can test pinning of checkbox column as well
                    pinColumns={{ left: 2, right: 2 }}
                />
            </ThemeProvider>
        );
        const tableElement = screen.getByTestId(TEST_ID);
        const headers = Array.from(
            tableElement.querySelectorAll("thead th")
        ) as HTMLElement[];

        // Use toHaveStyleRule to test emotion/styled-components CSS
        expect(headers[0]).toHaveStyleRule("position", "sticky");
        expect(headers[0]).toHaveStyleRule("left", "0px");

        expect(headers[1]).toHaveStyleRule("position", "sticky");
        expect(headers[1]).toHaveStyleRule("left", `${TABLE_COL_MIN_WIDTH}px`); // checkbox column uses min width

        expect(headers[2]).toHaveStyleRule("position", "sticky");
        expect(headers[2]).toHaveStyleRule(
            "left",
            `${TABLE_COL_MIN_WIDTH + testWidth}px`
        );

        expect(headers[headers.length - 1]).toHaveStyleRule(
            "position",
            "sticky"
        );
        expect(headers[headers.length - 1]).toHaveStyleRule("right", "0px");

        expect(headers[headers.length - 2]).toHaveStyleRule(
            "position",
            "sticky"
        );
        expect(headers[headers.length - 2]).toHaveStyleRule(
            "right",
            `${TABLE_COL_DEFAULT_WIDTH}px`
        ); // column without width defaults to width 150px
    });
});
