import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { ThemeProvider } from "@providers/themeProvider";
import { mockBrowserWindow } from "@utils/testUtils";
import { Pagination } from "../pagination";

mockBrowserWindow();

const TEST_ID = "pagination-test";

describe("Basic Pagination tests", () => {
    test("renders Pagination", () => {
        render(
            <ThemeProvider>
                <Pagination data-testid={TEST_ID} />
            </ThemeProvider>
        );
        const paginationElement = screen.getByTestId(TEST_ID);
        expect(paginationElement).toBeInTheDocument();
    });

    test("Page count", () => {
        const pageClass = "test-page-class";
        const pageSize = 5;
        const totalPages = 10;
        render(
            <ThemeProvider>
                <Pagination
                    itemRender={(page, type, element) => {
                        if (type === "page") {
                            return <span className={pageClass}>{element}</span>;
                        }
                        return element;
                    }}
                    data-testid={TEST_ID}
                    total={totalPages}
                    pageSize={pageSize}
                />
            </ThemeProvider>
        );
        const paginationElement = screen.getByTestId(TEST_ID);
        const pages = paginationElement.querySelectorAll(`.${pageClass}`);
        expect(pages.length).toEqual(totalPages / pageSize);
    });
});

describe("Pagination handler", () => {
    test("Page change handler", async () => {
        const onPageChange = jest.fn();
        const pageClass = "test-page-class";
        render(
            <ThemeProvider>
                <Pagination
                    itemRender={(page, type, element) =>
                        type === "page" ? (
                            <span className={pageClass}>{element}</span>
                        ) : (
                            element
                        )
                    }
                    data-testid={TEST_ID}
                    onChange={onPageChange}
                    total={10}
                    pageSize={5}
                />
            </ThemeProvider>
        );
        const paginationElement = screen.getByTestId(TEST_ID);
        const pages = paginationElement.querySelectorAll(`.${pageClass}`);
        fireEvent.click(pages[1]);
        await waitFor(() => {
            expect(onPageChange).toHaveBeenCalled();
        });
    });
});
