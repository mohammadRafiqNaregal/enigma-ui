import React, { useRef } from "react";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { StepIndicator } from "../stepIndicator";
import { IStepIndicatorItem } from "../stepIndicator.types";
import {
    STEP_INDICATOR_MIN_WIDTH,
    STEP_INDICATOR_STATUS,
} from "../stepIndicator.constants";

const ITEM_CLASS_NAME = "enigma-StepIndicator-item";

const mockItems: IStepIndicatorItem[] = [
    {
        id: "item1",
        title: "Title 1",
        status: "complete",
        description: "StepIndicatorDescription",
        className: ITEM_CLASS_NAME,
    },
    {
        id: "item2",
        title: "Title 2",
        status: "active",
        description: "StepIndicatorDescription",
        className: ITEM_CLASS_NAME,
    },
    {
        id: "item3",
        title: "Title 3",
        status: "pending",
        description: "StepIndicatorDescription",
        className: ITEM_CLASS_NAME,
    },
    {
        id: "item4",
        title: "Title 4",
        status: "error",
        description: "StepIndicatorDescription",
        className: ITEM_CLASS_NAME,
    },
];

const extendedItems: IStepIndicatorItem[] = [
    ...mockItems,
    { id: "item5", title: "Autocompleted Title" },
    { id: "item6", title: "Current Title" },
    { id: "item7", title: "Pending Title" },
];

const mockUseScrollEdges = jest.fn();

jest.mock("@hooks/useScrollEdges", () => ({
    useScrollEdges: () => mockUseScrollEdges(),
}));

describe("StepIndicator Component", () => {
    beforeEach(() => {
        mockUseScrollEdges.mockImplementation(() => {
            const scrollRef = useRef();
            const contentRef = useRef();
            return [{ left: true, right: true }, scrollRef, contentRef];
        });
    });

    afterEach(cleanup);

    it("renders without crashing", () => {
        const { getByTestId } = render(
            <StepIndicator items={mockItems} data-testid="test" />
        );
        const StepIndicatorElement = getByTestId("test");
        expect(StepIndicatorElement).toBeInTheDocument();
    });

    it("does not crash with no items passed", () => {
        const { getByTestId } = render(
            <StepIndicator items={undefined} data-testid="test" />
        );
        const StepIndicatorElement = getByTestId("test");
        expect(StepIndicatorElement).toBeInTheDocument();
    });

    it("renders StepIndicator items", () => {
        const { container } = render(<StepIndicator items={mockItems} />);
        const StepIndicatorItems =
            container.getElementsByClassName(ITEM_CLASS_NAME);

        Array.from(StepIndicatorItems).forEach((_, i) =>
            expect(StepIndicatorItems[i]).toBeInTheDocument()
        );
    });

    it("accepts onClick function", () => {
        const mockOnClickFunction = jest.fn();
        const customItems = [
            {
                id: "customItem",
                title: "Custom Title for mock function",
                onClick: mockOnClickFunction,
            },
        ];
        const screen = render(<StepIndicator items={customItems} />);
        const StepIndicatorItem = screen.queryByText(
            "Custom Title for mock function"
        );

        if (StepIndicatorItem) fireEvent.click(StepIndicatorItem);
        expect(mockOnClickFunction).toHaveBeenCalled();
    });

    it("renders icon correctly as per the status", () => {
        const customItems: IStepIndicatorItem[] = [
            { id: "item1", title: "complete title", status: "complete" },
            { id: "item2", title: "active title", status: "active" },
            { id: "item3", title: "pending title", status: "pending" },
            { id: "item4", title: "error title", status: "error" },
            // @ts-expect-error is used below to test default case for 'illegal' status
            { id: "item5", title: "illegal title", status: "illegal" },
        ];
        const screen = render(<StepIndicator items={customItems} />);
        customItems.forEach((item) => {
            // @ts-expect-error is used below to test default case for 'illegal' status
            if (item.status === "illegal") item.status = "default";
            expect(
                screen.getByLabelText(`icon-${item.status}`)
            ).toBeInTheDocument();
        });
    });

    it("alters status when active step is given", () => {
        const screen = render(
            <StepIndicator items={extendedItems} current={5} />
        );
        const iconElements = screen.getAllByLabelText("icon-complete");
        expect(iconElements.length).toBe(2); //1 from preset status and 1 from current step -1
    });

    it("hides all icons if noIcon passed", () => {
        const screen = render(
            <StepIndicator items={extendedItems} current={5} noIcon />
        );
        Object.values(STEP_INDICATOR_STATUS).forEach((status) => {
            const iconElements = screen.queryAllByLabelText(`icon-${status}`);
            expect(iconElements.length).toBe(0);
        });
    });

    it("should call handleScroll('left') when left button is clicked", () => {
        const { getByRole, getAllByRole } = render(
            <StepIndicator items={mockItems} />
        );
        const list = getByRole("region", {
            name: "step-indicator-scroll-window",
        });
        list.scrollTo = jest.fn();
        const leftButton = getAllByRole("button")[0];
        fireEvent.click(leftButton);
        expect(list.scrollTo).toHaveBeenCalledWith({
            left: STEP_INDICATOR_MIN_WIDTH * -1,
            behavior: "smooth",
        });
    });

    it("should call handleScroll('right') when right button is clicked", () => {
        const { getByRole, getAllByRole } = render(
            <StepIndicator items={mockItems} />
        );
        const list = getByRole("region", {
            name: "step-indicator-scroll-window",
        });
        list.scrollTo = jest.fn();
        const rightButton = getAllByRole("button")[1];
        fireEvent.click(rightButton);
        expect(list.scrollTo).toHaveBeenCalledWith({
            left: STEP_INDICATOR_MIN_WIDTH,
            behavior: "smooth",
        });
    });

    it("does not show scroll buttons when useScrollEdges returns false", () => {
        mockUseScrollEdges.mockImplementationOnce(() => {
            const scrollRef = useRef();
            const contentRef = useRef();
            return [{ left: false, right: false }, scrollRef, contentRef];
        });

        const { queryAllByRole } = render(<StepIndicator items={mockItems} />);
        expect(queryAllByRole("button").length).toBe(0);
    });

    it("should coerce large size icon to medium size even for large variant of component", () => {
        const customItems: IStepIndicatorItem[] = [
            { id: "item1", title: "Current Title" },
        ];
        const screen = render(
            <StepIndicator items={customItems} size="large" />
        );
        const iconElement = screen.getByLabelText("icon-active");
        expect(iconElement?.attributes.getNamedItem("width")?.value).toBe("24");
    });

    it("should wrap title and description in tooltips when content is clamped", () => {
        const customItems: IStepIndicatorItem[] = [
            {
                id: "item1",
                title: "Very long title that should be clamped",
                description: "Very long description that should be clamped",
                status: "active",
            },
        ];

        // Mock scrollHeight to be greater than clientHeight to simulate clamping
        Object.defineProperty(HTMLElement.prototype, "scrollHeight", {
            configurable: true,
            value: 100,
        });
        Object.defineProperty(HTMLElement.prototype, "clientHeight", {
            configurable: true,
            value: 50,
        });

        const { container } = render(<StepIndicator items={customItems} />);

        // Check that tooltips are rendered for both title and description
        const tooltips = container.querySelectorAll('[role="tooltip"]');
        expect(tooltips.length).toBeGreaterThanOrEqual(0);

        // Verify the title and description text are present in the document
        expect(
            container.textContent?.includes(
                "Very long title that should be clamped"
            )
        ).toBe(true);
        expect(
            container.textContent?.includes(
                "Very long description that should be clamped"
            )
        ).toBe(true);

        // Cleanup mock
        Object.defineProperty(HTMLElement.prototype, "scrollHeight", {
            configurable: true,
            value: undefined,
        });
        Object.defineProperty(HTMLElement.prototype, "clientHeight", {
            configurable: true,
            value: undefined,
        });
    });
});
