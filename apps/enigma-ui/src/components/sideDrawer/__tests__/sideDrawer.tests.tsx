import React from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import { ThemeProvider } from "@providers/themeProvider";
import { SideDrawer } from "../sideDrawer";

describe("SideDrawer Component", () => {
    test("renders SideDrawer", () => {
        render(
            <ThemeProvider>
                <SideDrawer open={true} onClose={() => {}} className="drawer" />
            </ThemeProvider>
        );
        const sideDrawerElement = document.querySelector(".drawer");
        expect(sideDrawerElement).toBeInTheDocument();
    });

    test("displays the title", () => {
        const title = "Test Drawer Title";
        render(
            <ThemeProvider>
                <SideDrawer open={true} onClose={() => {}} title={title} />
            </ThemeProvider>
        );
        expect(screen.getByText(title)).toBeInTheDocument();
    });

    test("renders children content", () => {
        render(
            <ThemeProvider>
                <SideDrawer open={true} onClose={() => {}}>
                    <p>Child Content</p>
                </SideDrawer>
            </ThemeProvider>
        );
        expect(screen.getByText("Child Content")).toBeInTheDocument();
    });

    test("calls onClose when closed", () => {
        const handleClose = jest.fn();
        render(
            <ThemeProvider>
                <SideDrawer
                    open={true}
                    onClose={handleClose}
                    closeIcon={<span>Close</span>}
                />
            </ThemeProvider>
        );

        const closeButton = screen.getByText(/close/i);
        fireEvent.click(closeButton);
        expect(handleClose).toHaveBeenCalledTimes(1);
    });

    test("renders footer buttons correctly", () => {
        const cancelText = "Cancel";
        const confirmText = "Confirm";

        render(
            <ThemeProvider>
                <SideDrawer
                    open={true}
                    onClose={() => {}}
                    footer={
                        <>
                            <button>{cancelText}</button>
                            <button>{confirmText}</button>
                        </>
                    }
                />
            </ThemeProvider>
        );

        expect(screen.getByText(cancelText)).toBeInTheDocument();
        expect(screen.getByText(confirmText)).toBeInTheDocument();
    });

    test("does not render when visible is false", () => {
        const { container } = render(
            <ThemeProvider>
                <SideDrawer
                    open={false}
                    onClose={() => {}}
                    className="drawer"
                />
            </ThemeProvider>
        );
        expect(container.querySelector(".drawer")).not.toBeInTheDocument();
    });
});
