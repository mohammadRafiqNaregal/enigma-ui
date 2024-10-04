import React from "react";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { Stepper } from "../stepper";
import { IStepperItemProps } from "../stepper.types";

const items: IStepperItemProps[] = [
    {
        label: "Title 1",
        status: "complete",
        description: "StepperDescription",
        className: "enigma-stepper-item",
    },
    {
        label: "Title 2",
        status: "pending",
        description: "StepperDescription",
        className: "enigma-stepper-item",
    },
    {
        label: "Title 3",
        status: "complete",
        description: "StepperDescription",
        className: "enigma-stepper-item",
    },
    {
        label: "Title 4",
        status: "error",
        description: "StepperDescription",
        className: "enigma-stepper-item",
    },
];
const sampleColors = {
    successColor: "#039855",
};
describe("Stepper Component", () => {
    afterEach(cleanup);

    it("renders without crashing", () => {
        const { getByTestId } = render(
            <Stepper items={items} data-testid="stepper" />
        );
        const stepperElement = getByTestId("stepper");
        expect(stepperElement).toBeInTheDocument();
    });

    it("renders stepper items", () => {
        const { container } = render(<Stepper items={items} />);
        const stepperItems = container.getElementsByClassName(
            "enigma-stepper-item"
        );

        for (let i = 0; i < stepperItems.length; i++) {
            expect(stepperItems[i]).toBeInTheDocument();
        }
    });

    it("accepts onClick function", () => {
        const mockOnClickFunction = jest.fn();
        const customItems = [
            ...items,
            {
                title: "Custom Title for mock function",
                className: "enigma-stepperItem-onClick",
                onClick: mockOnClickFunction,
            },
        ];
        const { container } = render(<Stepper items={customItems} />);
        const stepperItem = container.querySelector(
            ".enigma-stepperItem-onClick"
        );

        if (stepperItem) {
            fireEvent.click(stepperItem);
        }

        expect(mockOnClickFunction).toHaveBeenCalled();
    });

    it("accepts custom icon", () => {
        const customIcon = <span className="customIcon" />;
        const customItems = [
            {
                title: "Custom Title",
                icon: customIcon,
            },
        ];

        const { container } = render(<Stepper items={customItems} />);
        expect(container.querySelector(".customIcon")).toBeInTheDocument();
    });
    it("accepts custom icon and applies grayscale filter for default status", () => {
        const customIcon = <span className="customIcon" />;
        const customItems: IStepperItemProps[] = [
            {
                title: "Custom Title",
                icon: customIcon,
                status: "default",
            },
        ];

        const { container } = render(<Stepper items={customItems} />);
        const customIconElement = container.querySelector(".customIcon");

        const parentElement = customIconElement?.parentElement;
        expect(parentElement).toHaveStyle({
            filter: "grayscale(100%)",
        });
    });

    it("renders icon correctly as per the status", () => {
        const customItems: IStepperItemProps[] = [
            {
                title: "Custom Title",
                status: "complete",
            },
        ];
        const { container } = render(<Stepper items={customItems} />);
        const iconElement = container.querySelector(
            "[aria-label='icon-complete']"
        );
        expect(iconElement?.getAttribute("color")).toBe(
            sampleColors.successColor
        );
    });
    it("alters status when active step is given", () => {
        const customItems: IStepperItemProps[] = [
            ...items,
            {
                title: "Custom Title",
                status: "default",
            },
            {
                title: "Custom Title",
                status: "default",
            },
        ];
        const { container } = render(
            <Stepper items={customItems} activeStep={5} />
        );
        const iconElement = container.querySelector(
            "[aria-label='icon-complete']"
        );
        expect(iconElement).toBeInTheDocument();
    });
});
