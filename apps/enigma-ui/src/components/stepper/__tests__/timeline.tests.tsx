import React from "react";
import { cleanup, render } from "@testing-library/react";
import { Timeline } from "../timeline";
import { ITimelineItemProps } from "../stepper.types";

const items: ITimelineItemProps[] = [
    {
        label: "Title 1",
        status: "complete",
        description: "Timeline Description",
        className: "enigma-timeline-item",
    },
    {
        label: "Title 2",
        status: "active",
        description: "Timeline Description",
        className: "enigma-timeline-item",
    },
    {
        label: "Title 3",
        status: "complete",
        description: "Timeline Description",
        className: "enigma-timeline-item",
    },
];
const sampleColors = {
    successColor: "#039855",
};
describe("Timeline Component", () => {
    afterEach(cleanup);

    it("renders without crashing", () => {
        const { container } = render(
            <Timeline items={items} data-testid="timeline" />
        );
        const timelineItems = container.getElementsByClassName(
            "enigma-timeline-item"
        );

        for (let i = 0; i < timelineItems.length; i++) {
            expect(timelineItems[i]).toBeInTheDocument();
        }
    });

    it("accepts custom icon", () => {
        const customIcon = <span className="customIcon" />;
        const customItems = [
            {
                title: "Custom Title",
                icon: customIcon,
            },
        ];

        const { container } = render(<Timeline items={customItems} />);
        expect(container.querySelector(".customIcon")).toBeInTheDocument();
    });
    it("accepts custom icon and applies grayscale filter for default status", () => {
        const customIcon = <span className="customIcon" />;
        const customItems: ITimelineItemProps[] = [
            {
                title: "Custom Title",
                icon: customIcon,
                status: "default",
            },
        ];

        const { container } = render(<Timeline items={customItems} />);
        const customIconElement = container.querySelector(".customIcon");

        const parentElement = customIconElement?.parentElement;
        expect(parentElement).toHaveStyle({
            filter: "grayscale(100%)",
        });
    });
    it("renders icon correctly as per the status", () => {
        const customItems: ITimelineItemProps[] = [
            {
                title: "Custom Title",
                status: "complete",
            },
        ];
        const { container } = render(<Timeline items={customItems} />);
        const iconElement = container.querySelector(
            "[aria-label='icon-complete']"
        );
        expect(iconElement?.getAttribute("color")).toBe(
            sampleColors.successColor
        );
    });
    it("alters status when active step is given", () => {
        const customItems: ITimelineItemProps[] = [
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
            <Timeline items={customItems} activeStep={5} />
        );
        const iconElement = container.querySelector(
            "[aria-label='icon-complete']"
        );
        expect(iconElement).toBeInTheDocument();
    });
});
