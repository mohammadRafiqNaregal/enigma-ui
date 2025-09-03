import React from "react";
import { cleanup, render } from "@testing-library/react";
import { Badge, BadgeType, TBadgeTypes } from "../index";

describe("Badge", () => {
    const types = Object.keys(BadgeType);
    const sizes = ["xxsmall", "xsmall", "small"] as const;
    afterEach(cleanup);

    it("renders default badge component", () => {
        const { getByText } = render(<Badge label="Test Label" />);
        expect(getByText("Test Label")).toBeInTheDocument();
    });

    it.each(types)("renders all types of badge component", (type) => {
        const { getByText } = render(
            <Badge label={`Test ${type}`} type={type as TBadgeTypes} />
        );
        expect(getByText(`Test ${type}`)).toBeInTheDocument();
    });

    it.each(sizes)("renders all sizing of badge component", (size) => {
        const { getByText } = render(
            <Badge label={`Test ${size}`} size={size} />
        );
        expect(getByText(`Test ${size}`)).toBeInTheDocument();
    });

    it("renders icon for badge component", () => {
        const { container } = render(
            <Badge label="Test Label" icon={<svg />} />
        );
        const element = container.getElementsByTagName("svg")[0];
        expect(element).toBeInTheDocument();
    });

    it("renders outline badge component", () => {
        const { getByText } = render(
            <Badge label="Test Label" variant="outline" />
        );
        const element = getByText("Test Label");
        expect(element).toBeInTheDocument();
        expect(element.parentElement).toHaveStyle(`border-width: 1.5px`);
        expect(element.parentElement).toHaveStyle(`border-style: solid`);
        expect(element.parentElement).toHaveStyle(
            `background-color: transparent`
        );
    });
});
