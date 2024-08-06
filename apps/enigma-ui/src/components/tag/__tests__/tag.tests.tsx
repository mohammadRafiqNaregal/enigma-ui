import React from "react";
import { render, fireEvent, cleanup } from "@testing-library/react";
import { Size } from "@type/sizing";
import { Tag } from "../tag";

const customCloseIcon = "custom-close-icon";

describe("Tag", () => {
    const onClose = jest.fn();
    const onClick = jest.fn();
    afterEach(cleanup);

    it("renders children", () => {
        const { getByText } = render(<Tag>Test</Tag>);
        expect(getByText("Test")).toBeInTheDocument();
    });

    it("renders for different sizes without crashing", () => {
        render(
            <Tag size={Size.small} closeIcon>
                Test
            </Tag>
        );
        render(
            <Tag size={Size.medium} closeIcon>
                Test
            </Tag>
        );
        render(
            <Tag size={Size.large} closeIcon>
                Test
            </Tag>
        );
    });

    it("calls onClose when close icon is clicked", () => {
        const { container } = render(
            <Tag closeIcon onClose={onClose}>
                Test
            </Tag>
        );
        const element = container.getElementsByTagName("svg")[0];
        expect(element).toBeInTheDocument();
        fireEvent.click(element);
        expect(onClose).toHaveBeenCalled();
    });

    it("renders custom close icon", () => {
        const { getByTestId } = render(
            <Tag closeIcon={<div data-testid={customCloseIcon}>X</div>}>
                Test
            </Tag>
        );
        expect(getByTestId(customCloseIcon)).toBeInTheDocument();
    });

    it("renders prefix icon", () => {
        const { getByTestId } = render(
            <Tag prefix={<div data-testid="icon">icon</div>}>Test</Tag>
        );
        expect(getByTestId("icon")).toBeInTheDocument();
    });

    it("renders prefix icon with default closeIcon", () => {
        const { getByTestId } = render(
            <Tag prefix={<div data-testid="icon">icon</div>} closeIcon>
                Test
            </Tag>
        );
        expect(getByTestId("icon")).toBeInTheDocument();
    });

    it("closeIcon callback triggers with prefix icon and default closeIcon", () => {
        const { container, getByTestId } = render(
            <Tag
                prefix={<div data-testid="icon">icon</div>}
                closeIcon
                onClose={onClose}
            >
                Test
            </Tag>
        );
        expect(getByTestId("icon")).toBeInTheDocument();
        const element = container.getElementsByTagName("svg")[0];
        expect(element).toBeInTheDocument();
        fireEvent.click(element);
        expect(onClose).toHaveBeenCalled();
    });

    it("renders prefix icon with custom closeIcon", () => {
        const { getByTestId } = render(
            <Tag
                prefix={<div data-testid="icon">icon</div>}
                closeIcon={<div data-testid={customCloseIcon}>close icon</div>}
            >
                Test
            </Tag>
        );
        expect(getByTestId("icon")).toBeInTheDocument();
        expect(getByTestId(customCloseIcon)).toBeInTheDocument();
    });

    it("closeIcon callback triggers with prefix icon and custom closeIcon", () => {
        const { getByTestId } = render(
            <Tag
                prefix={<div data-testid="icon">icon</div>}
                closeIcon={<div data-testid={customCloseIcon}>close icon</div>}
            >
                Test
            </Tag>
        );
        expect(getByTestId("icon")).toBeInTheDocument();
        expect(getByTestId(customCloseIcon)).toBeInTheDocument();
        fireEvent.click(getByTestId(customCloseIcon));
        expect(onClose).toHaveBeenCalled();
    });
    it("onClick callback triggers with prefix icon and closeIcon", () => {
        const { getByTestId } = render(
            <Tag
                prefix={<div data-testid="icon">icon</div>}
                closeIcon={<div data-testid={customCloseIcon}>close icon</div>}
                onClick={onClick}
                onClose={onClose}
            >
                Test
            </Tag>
        );
        expect(getByTestId(customCloseIcon)).toBeInTheDocument();
        fireEvent.click(getByTestId("icon") as Element);
        expect(onClick).toHaveBeenCalled();
        fireEvent.click(getByTestId(customCloseIcon) as Element);
        expect(onClose).toHaveBeenCalled();
    });
    it("onClick callback does not trigger on clicking closeIcon", () => {
        const { getByTestId } = render(
            <Tag
                prefix={<div data-testid="icon">icon</div>}
                closeIcon={<div data-testid={customCloseIcon}>close icon</div>}
                onClick={onClick}
                onClose={onClose}
            >
                Test
            </Tag>
        );
        expect(getByTestId(customCloseIcon)).toBeInTheDocument();
        fireEvent.click(getByTestId(customCloseIcon) as Element);
        expect(onClose).toHaveBeenCalled();
    });
});
