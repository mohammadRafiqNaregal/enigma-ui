import React from "react";
import { cleanup, render } from "@testing-library/react";
import { Badge } from "../badge";

const dummyTokenValues = {
    colorPrimaryBg: "#722ed1",
    colorPrimary: "#5f259f",
    borderRadiusXS: 16,
    fontSize: 14,
    lineHeight: 1.4,
    fontSizeIcon: 12,
    lineHeightSM: 1.5,
    fontFamily: "sans-serif",
};

jest.mock("antd", () => ({
    theme: {
        useToken: () => ({
            token: dummyTokenValues,
        }),
    },
}));

describe("Badge component", () => {
    const sampleTestColor = "#f50";
    afterEach(cleanup);

    it("renders without crashing", () => {
        render(<Badge>Test</Badge>);
    });

    it("displays the correct text with correct styles", () => {
        const { getByText } = render(<Badge>Test</Badge>);
        expect(getByText("Test")).toBeInTheDocument();
        expect(getByText("Test")).toHaveStyle(
            `color: ${dummyTokenValues.colorPrimary}; 
            border-color: ${dummyTokenValues.colorPrimary};
            font-size: ${dummyTokenValues.fontSize}px; 
            padding: 2px 12px;
            `
        );
    });

    it("displays the correct text using ReactNode correct styles", () => {
        const { getByText } = render(
            <Badge>
                <span>React Node</span>
            </Badge>
        );
        expect(getByText("React Node")).toBeInTheDocument();
    });

    it("applies the correct variant styles for: outlined", () => {
        const { getByText } = render(<Badge variant="outlined">Test</Badge>);
        expect(getByText("Test")).toHaveStyle(
            `color: ${dummyTokenValues.colorPrimary}; border-color: ${dummyTokenValues.colorPrimary}`
        );
    });

    it("applies the correct variant styles for: filled", () => {
        const { getByText: getByTextFilled } = render(
            <Badge variant="filled">Filled Badge</Badge>
        );
        expect(getByTextFilled("Filled Badge")).toHaveStyle(
            `background-color: ${dummyTokenValues.colorPrimaryBg}; color: ${dummyTokenValues.colorPrimary}`
        );
    });

    it("applies the correct size styles for: small", () => {
        const { getByText } = render(<Badge size="small">Small Variant</Badge>);
        expect(getByText("Small Variant")).toHaveStyle(
            `font-size: ${dummyTokenValues.fontSizeIcon}px; padding: 2px 8px;`
        );
    });

    it("applies the correct size styles for: medium", () => {
        const { getByText } = render(<Badge size="medium">Test</Badge>);
        expect(getByText("Test")).toHaveStyle(
            `font-size: ${dummyTokenValues.fontSize}px; padding: 2px 12px;`
        );
    });

    it("applies the correct size styles for: large", () => {
        const { getByText } = render(<Badge size="large">Test</Badge>);
        expect(getByText("Test")).toHaveStyle(
            `font-size: ${dummyTokenValues.fontSize}px; padding: 4px 12px;`
        );
    });

    it("applies the correct max width styles", () => {
        const { getByText } = render(<Badge maxWidth="100px">Test</Badge>);
        expect(getByText("Test")).toHaveStyle(
            "max-width: 100px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;"
        );
    });

    it("accepts a color prop", () => {
        const { getByText } = render(
            <Badge color={sampleTestColor}>Test</Badge>
        );
        expect(getByText("Test")).toHaveStyle(
            `border-color: ${sampleTestColor}`
        );
    });

    it("accepts a background color prop", () => {
        const { getByText } = render(
            <Badge variant="filled" backgroundColor={sampleTestColor}>
                Test
            </Badge>
        );

        expect(getByText("Test")).toHaveStyle(
            `background-color: ${sampleTestColor}`
        );
    });

    it("accepts a background color with a color prop", () => {
        const { getByText } = render(
            <Badge
                variant="filled"
                backgroundColor={sampleTestColor}
                color="#c99282"
            >
                Test
            </Badge>
        );

        expect(getByText("Test")).toHaveStyle(
            `background-color: ${sampleTestColor}; color : #c99282`
        );
    });

    it("accepts additional props", () => {
        const { getByTestId } = render(<Badge data-testid="badge">Test</Badge>);
        expect(getByTestId("badge")).toBeInTheDocument();
    });

    it("accepts external classnames to override styles", () => {
        const style = document.createElement("style");
        style.innerHTML = `
            .custom {
                border-color: ${sampleTestColor};
            }
        `;
        document.head.appendChild(style);

        const { getByText } = render(<Badge className="custom">Test</Badge>);

        expect(getByText("Test")).toHaveStyle(
            `border-color: ${sampleTestColor}`
        );
    });

    it("accepts external `styles` prop to override styles", () => {
        const { getByText } = render(
            <Badge style={{ borderColor: sampleTestColor }}>Test</Badge>
        );

        expect(getByText("Test")).toHaveStyle(
            `border-color: ${sampleTestColor}`
        );
    });
});
