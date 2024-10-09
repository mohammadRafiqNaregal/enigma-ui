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
import { EMPTY_VIEW } from "../core/components/tableEmptyState";
import { IDeveloper, useTableMock } from "../mocks/useTableMock.mock";
import Table from "../table";
import { RowSelectionType } from "../table.types";

const TEST_ID = "table";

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
    test("Scrollable Table", () => {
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
        const isScrollable =
            tableElement.parentElement!.scrollWidth >
            tableElement.parentElement!.clientWidth;
        waitFor(() => {
            expect(isScrollable).toBeTruthy();
        });
    });

    test("No data table", () => {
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

        waitFor(() => {
            expect(emptyTableText).toBeInTheDocument();
        });
    });

    test("loading table", () => {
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

        waitFor(() => {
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

    test("Sticky Header", () => {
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
        waitFor(() => {
            expect(style.position).toBe("sticky");
        });
    });
});

describe("Table handlers", () => {
    test("Row click", () => {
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

        waitFor(() => {
            const dataRowElement = tableElement.querySelector("tbody tr");
            if (dataRowElement) {
                fireEvent.click(dataRowElement);
                expect(handleRowClick).toBeCalled();
            }
        });
    });
});

describe("Table Pagination", () => {
    test("renders table pages", () => {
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
        const tableElement = screen.getByTestId(TEST_ID);
        const paginationElement = tableElement.querySelector(
            `.${paginationClassName}`
        );
        waitFor(() => {
            expect(paginationElement).toBeInTheDocument();
        });
    });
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
        expect(onSelectionChange).toHaveBeenCalledWith(["1"], [{ "1": true }]);
        if (checkBoxes) fireEvent.click(checkBoxes[2]);
        expect(onSelectionChange).toHaveBeenCalledWith(
            ["1", "2"],
            [
                {
                    "2": true,
                },
            ]
        );
        expect(onSelectionChange).toHaveBeenCalledTimes(2);
    });
});
