import React from "react";
import {
    render,
    screen,
    fireEvent,
    waitFor,
    act,
} from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { ThemeProvider } from "@providers/themeProvider";
import { Modal } from "../modal";

describe("Default Modal", () => {
    const onClose = jest.fn();
    beforeEach(() => {
        act(() => {
            render(
                <ThemeProvider>
                    <Modal open={true} onCancel={onClose} />
                </ThemeProvider>
            );
        });
        onClose.mockReset();
    });

    test("It should render a default Modal", async () => {
        const modalElement = screen.getByRole("dialog");
        expect(modalElement).toBeInTheDocument();
    });

    test("It should render a 2 buttons", async () => {
        const buttonElements = screen.getAllByRole("button");
        expect(buttonElements.length).toBe(2);
    });

    test("It should render default ok and cancel button", async () => {
        expect(screen.getByText("Confirm")).toBeInTheDocument();
        expect(screen.getByText("Cancel")).toBeInTheDocument();
    });

    test("It should close the modal when clicked on any button", async () => {
        const confirmBtn = document.querySelector("button");
        fireEvent.click(confirmBtn!);
        await waitFor(() => {
            expect(onClose).toHaveBeenCalled();
        });
    });
});

describe("Custom Modal", () => {
    beforeEach(() => {
        act(() => {
            render(
                <ThemeProvider>
                    <Modal open={true} title="Custom Modal">
                        <div className="modal-content">Some custom content</div>
                    </Modal>
                </ThemeProvider>
            );
        });
    });

    test("It should render a Modal with custom title", () => {
        expect(screen.queryByText("Custom Modal")).toBeInTheDocument();
    });

    test("It should render a Modal with custom content", () => {
        expect(screen.queryByText("Some custom content")).toBeInTheDocument();
    });
});

describe("Modal with custom click handlers", () => {
    test("It should invoke callbacks for Ok anc Cancel button clicks", async () => {
        const onOkClicked = jest.fn();
        const onCancelClicked = jest.fn();
        act(() => {
            render(
                <ThemeProvider>
                    <Modal
                        open={true}
                        title="Custom Modal"
                        onOk={onOkClicked}
                        onCancel={onCancelClicked}
                    >
                        <div className="modal-content">Some custom content</div>
                    </Modal>
                </ThemeProvider>
            );
        });
        const user = userEvent.setup();
        const buttonElements = screen.getAllByRole("button");

        await user.click(buttonElements[1]);
        expect(onOkClicked).toBeCalledTimes(1);

        await user.click(buttonElements[0]);
        expect(onCancelClicked).toBeCalledTimes(1);
    });
});

describe("Modal with Footer as null", () => {
    beforeEach(() => {
        act(() => {
            render(
                <ThemeProvider>
                    <Modal open={true} title="Custom Modal" footer={null}>
                        <div className="modal-content">Some custom content</div>
                    </Modal>
                </ThemeProvider>
            );
        });
    });

    test("It should render a Modal with custom title", () => {
        expect(screen.queryByText("Custom Modal")).toBeInTheDocument();
    });

    test("It should not render the footer", () => {
        expect(
            screen.queryByRole("button", { name: "Cancel" })
        ).not.toBeInTheDocument();
        expect(
            screen.queryByRole("button", { name: "Confirm" })
        ).not.toBeInTheDocument();
    });
});

describe("Render modal of size large", () => {
    beforeEach(() => {
        act(() => {
            render(
                <ThemeProvider>
                    <Modal open={true} title="Custom Modal" size="large">
                        <div className="modal-content">
                            Content of Large Modal
                        </div>
                    </Modal>
                </ThemeProvider>
            );
        });
    });

    test("render a Modal with custom title", () => {
        expect(screen.queryByText("Custom Modal")).toBeInTheDocument();
    });

    test("render a Modal with custom content", () => {
        expect(screen.getByText("Content of Large Modal")).toBeInTheDocument();
    });

    test("render a Modal with a divider", () => {
        expect(screen.queryByRole("separator")).toBeTruthy();
    });
});
