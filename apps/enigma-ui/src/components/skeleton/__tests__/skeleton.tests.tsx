import React from "react";
import { css } from "@emotion/css";
import { cleanup, render } from "@testing-library/react";
import { Skeleton } from "../skeleton";

describe("Skeleton component", () => {
    const sampleTestColor = "#fbfbfb";
    const sampleHeight = "40px";
    const sampleWidth = "80px";
    afterEach(cleanup);

    it("renders without crashing", () => {
        render(<Skeleton />);
    });

    it("also accepts some children and displays the correct child text", () => {
        const { getByText } = render(<Skeleton>Test</Skeleton>);
        expect(getByText("Test")).toBeInTheDocument();
    });

    it("displays the correct text using ReactNode as children", () => {
        const { getByText } = render(
            <Skeleton>
                <span>React Node</span>
            </Skeleton>
        );
        expect(getByText("React Node")).toBeInTheDocument();
    });

    it("accepts additional props", () => {
        const { getByTestId } = render(
            <Skeleton data-testid="skeleton">Test</Skeleton>
        );
        expect(getByTestId("skeleton")).toBeInTheDocument();
    });

    it("accepts external classnames to override styles", () => {
        const customClass = css`
            background-color: ${sampleTestColor};
        `;

        const { getByText } = render(
            <Skeleton className={customClass}>Test</Skeleton>
        );

        expect(getByText("Test")).toHaveStyle(
            `background-color: ${sampleTestColor}`
        );
    });

    it("accepts `style` prop to apply custom styles", () => {
        const { getByText } = render(
            <Skeleton style={{ height: sampleHeight, width: sampleWidth }}>
                Test
            </Skeleton>
        );

        expect(getByText("Test")).toHaveStyle(
            `height: ${sampleHeight}; width: ${sampleWidth}`
        );
    });

    it("accepts `variant` prop to apply custom variants", () => {
        const { getByText } = render(<Skeleton variant="text">Test</Skeleton>);
        expect(getByText("Test")).toHaveStyle("transform: scale(1, 0.8)");
    });

    it("accepts a backgroundColor prop", () => {
        const { getByText } = render(
            <Skeleton backgroundColor={sampleTestColor}>Test</Skeleton>
        );
        expect(getByText("Test")).toHaveStyle(
            `background-color: ${sampleTestColor}`
        );
    });
    it("accepts a color prop", () => {
        const { getByText } = render(
            <Skeleton color={sampleTestColor}>Test</Skeleton>
        );
        expect(getByText("Test")).toHaveStyle(
            `background-image: linear-gradient(90deg, transparent, ${sampleTestColor}, transparent)`
        );
    });
});
