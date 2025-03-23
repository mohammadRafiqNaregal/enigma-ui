import React from "react";
import {
    act,
    fireEvent,
    render,
    screen,
    waitFor,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import kebabCase from "lodash/kebabCase";
import { Button } from "@components/button";
import { popoverToPlacementMap } from "../popover.types";
import { Popover } from "../popover";

const popoverContent = "Default Popover";
const buttonLabel = "Open Popover";
const renderPopover = (popoverProps = {}, buttonProps = {}) => {
    render(
        <Popover {...popoverProps} content={popoverContent}>
            <Button {...buttonProps}>{buttonLabel}</Button>
        </Popover>
    );
};

describe("render default popover", () => {
    beforeEach(() => {
        act(() => {
            renderPopover({ isOpen: true });
        });
    });

    test("renders trigger button", async () => {
        await waitFor(() => {
            expect(
                screen.getByRole("button", { name: buttonLabel, hidden: true })
            ).toBeInTheDocument();
        });
    });

    test("renders content of popover", async () => {
        await waitFor(() => {
            expect(screen.queryByText(popoverContent)).toBeInTheDocument();
        });
    });
});

describe("Close popover on outside interaction", () => {
    test("close popover", async () => {
        render(
            <div data-testid="testDiv">
                <Popover content={popoverContent}>
                    <Button>{buttonLabel}</Button>
                </Popover>
            </div>
        );
        const button = screen.getByRole("button", { name: buttonLabel });
        await userEvent.click(button);
        await waitFor(() => {
            expect(screen.queryByText(popoverContent)).toBeInTheDocument();
        });
        await userEvent.click(screen.getByTestId("testDiv"));
        await waitFor(() => {
            expect(screen.queryByText(popoverContent)).not.toBeInTheDocument();
        });
    });
});

describe("render popover with different trigger", () => {
    test("render popover with click trigger", async () => {
        const mockOnClick = jest.fn();
        renderPopover({ trigger: "click" }, { onClick: mockOnClick });
        const button = screen.getByRole("button", { name: buttonLabel });
        expect(screen.queryByText(popoverContent)).not.toBeInTheDocument();
        await userEvent.click(button);
        await waitFor(() => {
            expect(screen.queryByText(popoverContent)).toBeInTheDocument();
        });
        await userEvent.click(button);
        await waitFor(() => {
            expect(screen.queryByText(popoverContent)).not.toBeInTheDocument();
        });
        expect(mockOnClick).toHaveBeenCalledTimes(2);
    });

    test("render popover with hover trigger", async () => {
        const mockOnMouseEnter = jest.fn();
        const mockOnMouseLeave = jest.fn();
        renderPopover(
            { trigger: "hover" },
            { onMouseEnter: mockOnMouseEnter, onMouseLeave: mockOnMouseLeave }
        );
        const button = screen.getByRole("button", { name: buttonLabel });
        expect(screen.queryByText(popoverContent)).not.toBeInTheDocument();
        await userEvent.hover(button);
        await waitFor(() => {
            expect(screen.queryByText(popoverContent)).toBeInTheDocument();
        });
        expect(mockOnMouseEnter).toHaveBeenCalled();
        await userEvent.unhover(button);
        await waitFor(() => {
            expect(screen.queryByText(popoverContent)).not.toBeInTheDocument();
        });
        expect(mockOnMouseLeave).toHaveBeenCalled();
    });

    test("render popover with focus trigger", async () => {
        const mockOnFocus = jest.fn();
        const mockOnBlur = jest.fn();
        renderPopover(
            { trigger: "focus" },
            { onFocus: mockOnFocus, onBlur: mockOnBlur }
        );
        const button = screen.getByRole("button", { name: buttonLabel });
        expect(screen.queryByText(popoverContent)).not.toBeInTheDocument();
        fireEvent.focus(button);
        await waitFor(() => {
            expect(screen.queryByText(popoverContent)).toBeInTheDocument();
        });
        expect(mockOnFocus).toHaveBeenCalled();
        fireEvent.blur(button);
        await waitFor(() => {
            expect(screen.queryByText(popoverContent)).not.toBeInTheDocument();
        });
        expect(mockOnBlur).toHaveBeenCalled();
    });
});

describe("render popover with different placement", () => {
    const placements = Object.keys(popoverToPlacementMap);
    test.each(placements)(`render popover`, async (placement) => {
        renderPopover({ placement, isOpen: true });
        const expectedPlacementAtrribute = kebabCase(placement)
            .replace(/-/g, " ")
            .toLowerCase();
        await waitFor(() => {
            expect(
                screen.getByRole("presentation", { hidden: true })
            ).toHaveAttribute("aria-placement", expectedPlacementAtrribute);
        });
    });
});
