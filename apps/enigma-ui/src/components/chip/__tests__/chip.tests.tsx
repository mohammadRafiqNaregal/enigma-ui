import React from "react";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { Chip } from "../index";

describe("Chip", () => {
    const customCloseIcon = "custom-close-icon";
    afterEach(cleanup);

    it("renders correctly", () => {
        const { getByText } = render(<Chip>Test</Chip>);
        expect(getByText("Test")).toBeInTheDocument();
    });

    it("renders different sizes without crashing", () => {
        render(<Chip size={"small"}>Test</Chip>);
        render(<Chip size={"medium"}>Test</Chip>);
    });

    it("renders disabled chip", () => {
        render(<Chip disabled>Test</Chip>);
    });

    it("calls onClose when close icon is clicked", () => {
        const onClose = jest.fn();
        const { container } = render(
            <Chip closeIcon onClose={onClose}>
                Test
            </Chip>
        );
        const element = container.getElementsByTagName("svg")[0];
        expect(element).toBeInTheDocument();
        fireEvent.click(element);
        expect(onClose).toHaveBeenCalled();
    });

    it("renders custom close icon", () => {
        const { getByTestId } = render(
            <Chip closeIcon={<div data-testid={customCloseIcon}>X</div>}>
                Test
            </Chip>
        );
        expect(getByTestId(customCloseIcon)).toBeInTheDocument();
    });

    it("renders prefix icon", () => {
        const { getByTestId } = render(
            <Chip prefix={<div data-testid="icon">icon</div>}>Test</Chip>
        );
        expect(getByTestId("icon")).toBeInTheDocument();
    });

    it("renders prefix icon with default closeIcon", () => {
        const { getByTestId } = render(
            <Chip prefix={<div data-testid="icon">icon</div>} closeIcon>
                Test
            </Chip>
        );
        expect(getByTestId("icon")).toBeInTheDocument();
    });

    it("renders prefix icon with custom closeIcon", () => {
        const onClose = jest.fn();
        const { getByTestId } = render(
            <Chip
                prefix={<div data-testid="icon">icon</div>}
                closeIcon={<div data-testid={customCloseIcon}>close icon</div>}
                onClose={onClose}
            >
                Test
            </Chip>
        );
        expect(getByTestId("icon")).toBeInTheDocument();
        expect(getByTestId(customCloseIcon)).toBeInTheDocument();
    });

    it("closeIcon callback triggers with prefix icon and default closeIcon", () => {
        const onClose = jest.fn();
        const { container, getByTestId } = render(
            <Chip
                prefix={<div data-testid="icon">icon</div>}
                closeIcon
                onClose={onClose}
            >
                Test
            </Chip>
        );
        expect(getByTestId("icon")).toBeInTheDocument();
        const element = container.getElementsByTagName("svg")[0];
        expect(element).toBeInTheDocument();
        fireEvent.click(element);
        expect(onClose).toHaveBeenCalled();
    });

    it("chip onClick triggered with closeIcon", () => {
        const onClick = jest.fn();
        const { getByTestId } = render(
            <Chip onClick={onClick} data-testid="chip" closeIcon>
                Test
            </Chip>
        );

        const element = getByTestId("chip");
        expect(element).toBeInTheDocument();
        fireEvent.click(element);
        expect(onClick).toHaveBeenCalled();
    });

    it("neither onClick or onClose triggered when disabled is true", () => {
        const onClick = jest.fn();
        const { getByTestId } = render(
            <Chip
                onClick={onClick}
                data-testid="chip"
                closeIcon
                disabled={true}
            >
                Test
            </Chip>
        );

        const element = getByTestId("chip");
        expect(element).toBeInTheDocument();
        fireEvent.click(element);
        expect(onClick).not.toHaveBeenCalled();
    });

    it("chip moves to selected state", () => {
        const onClick = jest.fn();
        const { getByTestId } = render(
            <Chip onClick={onClick} data-testid="chip">
                Test
            </Chip>
        );

        const element = getByTestId("chip");
        expect(element).toBeInTheDocument();
        fireEvent.click(element);
        expect(onClick).toHaveBeenCalled();
    });

    it("renders & state changes on group of chips", () => {
        const onChange = jest.fn();

        const options = [
            { "label": "Apple", "value": "Apple", "data-testid": "appleChip" },
            { label: "Pear", value: "Pear" },
            { label: "Orange", value: "Orange" },
        ];

        const { getByTestId } = render(
            <Chip.Group
                options={options}
                onChange={onChange}
                data-testid="chipGroup"
            />
        );

        const chipGroup = getByTestId("chipGroup");
        expect(chipGroup).toBeInTheDocument();

        const appleChip = getByTestId("appleChip");
        expect(appleChip).toBeInTheDocument();
        fireEvent.click(appleChip);
        expect(JSON.stringify(onChange.mock.calls[0][1])).toBe(
            JSON.stringify(["Apple"])
        );

        fireEvent.click(appleChip);
        expect(JSON.stringify(onChange.mock.calls[1][1])).toBe(
            JSON.stringify([])
        );
    });
});
