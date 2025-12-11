import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { UserOutlined } from "@phonepe/enigma-ui-icons";
import Card from "../card";
import { CardState } from "../card.types";

// Test constants to avoid duplication
const TEST_HEADING = "Test Heading";
const TEST_DESCRIPTION = "Test Description";
const TEST_IMAGE_URL = "https://example.com/image.jpg";
const TEST_DISABLED_CURSOR = { cursor: "not-allowed" };

describe("Card Component", () => {
    describe("Card.Default", () => {
        it("renders default card with header", () => {
            render(
                <Card.Default
                    header={{
                        heading: TEST_HEADING,
                        description: TEST_DESCRIPTION,
                    }}
                />
            );
            expect(screen.getByText(TEST_HEADING)).toBeInTheDocument();
            expect(screen.getByText(TEST_DESCRIPTION)).toBeInTheDocument();
        });

        it("renders card with leading icon", () => {
            const { container } = render(
                <Card.Default
                    header={{
                        leadingIcon: <UserOutlined size="medium" />,
                        heading: "With Icon",
                    }}
                />
            );
            const svgElement = container.querySelector("svg");
            expect(svgElement).toBeInTheDocument();
        });

        it("renders card with trailing actions", () => {
            render(
                <Card.Default
                    header={{
                        heading: "Test",
                        trailingAction: <button>Action 1</button>,
                        trailingActionSecondary: <button>Action 2</button>,
                    }}
                />
            );
            expect(screen.getByText("Action 1")).toBeInTheDocument();
            expect(screen.getByText("Action 2")).toBeInTheDocument();
        });

        it("renders card with content", () => {
            render(
                <Card.Default
                    header={{ heading: "Test" }}
                    content={<div>Card Content</div>}
                />
            );
            expect(screen.getByText("Card Content")).toBeInTheDocument();
        });

        it("renders card with footer", () => {
            render(
                <Card.Default
                    header={{ heading: "Test" }}
                    footer={<button>Footer Button</button>}
                />
            );
            expect(screen.getByText("Footer Button")).toBeInTheDocument();
        });

        it("renders card with custom width", () => {
            const { container } = render(
                <Card.Default width="500px" header={{ heading: "Test" }} />
            );
            const cardElement = container.firstChild as HTMLElement;
            expect(cardElement).toHaveStyle({ width: "500px" });
        });

        it("applies custom className", () => {
            const { container } = render(
                <Card.Default
                    className="custom-class"
                    header={{ heading: "Test" }}
                />
            );
            const cardElement = container.firstChild as HTMLElement;
            expect(cardElement).toHaveClass("custom-class");
        });
    });

    describe("Card.Image", () => {
        it("renders image card with image", () => {
            render(
                <Card.Image
                    imageSrc="https://example.com/image.jpg"
                    imageAlt="Test Image"
                    heading="Image Card"
                />
            );
            const imageElement = screen.getByAltText("Test Image");
            expect(imageElement).toBeInTheDocument();
            expect(imageElement).toHaveAttribute(
                "src",
                "https://example.com/image.jpg"
            );
        });

        it("renders image card with default alt text", () => {
            render(
                <Card.Image
                    imageSrc="https://example.com/image.jpg"
                    heading="Image Card"
                />
            );
            const imageElement = screen.getByRole("img");
            expect(imageElement).toBeInTheDocument();
            expect(imageElement).toHaveAttribute("alt", "");
        });

        it("renders image card with heading and description", () => {
            render(
                <Card.Image
                    imageSrc="https://example.com/image.jpg"
                    heading={TEST_HEADING}
                    description={TEST_DESCRIPTION}
                />
            );
            expect(screen.getByText(TEST_HEADING)).toBeInTheDocument();
            expect(screen.getByText(TEST_DESCRIPTION)).toBeInTheDocument();
        });

        it("renders image card with footer", () => {
            render(
                <Card.Image
                    imageSrc="https://example.com/image.jpg"
                    heading="Test"
                    footer={<button>View More</button>}
                />
            );
            expect(screen.getByText("View More")).toBeInTheDocument();
        });
    });

    describe("Card.Slot", () => {
        it("renders slot card with custom content", () => {
            render(<Card.Slot content={<div>Custom Slot Content</div>} />);
            expect(screen.getByText("Custom Slot Content")).toBeInTheDocument();
        });

        it("renders slot card with custom width", () => {
            const { container } = render(
                <Card.Slot width="600px" content={<div>Content</div>} />
            );
            const cardElement = container.firstChild as HTMLElement;
            expect(cardElement).toHaveStyle({ width: "600px" });
        });
    });

    describe("Card States", () => {
        it("renders card with default state", () => {
            const { container } = render(
                <Card.Default
                    state={CardState.default}
                    header={{ heading: "Default State" }}
                />
            );
            const cardElement = container.firstChild as HTMLElement;
            expect(cardElement).toBeInTheDocument();
        });

        it("renders card with active state", () => {
            const { container } = render(
                <Card.Default
                    state={CardState.active}
                    header={{ heading: "Active State" }}
                />
            );
            const cardElement = container.firstChild as HTMLElement;
            expect(cardElement).toBeInTheDocument();
        });

        it("renders card with disabled state", () => {
            const { container } = render(
                <Card.Default
                    state={CardState.disabled}
                    header={{ heading: "Disabled State" }}
                />
            );
            const cardElement = container.firstChild as HTMLElement;
            expect(cardElement).toHaveStyle(TEST_DISABLED_CURSOR);
        });

        it("disables interactions when card is disabled", () => {
            const handleClick = jest.fn();
            render(
                <Card.Default
                    state={CardState.disabled}
                    header={{ heading: "Disabled" }}
                    footer={<button onClick={handleClick}>Click Me</button>}
                />
            );

            const button = screen.getByText("Click Me");
            const buttonParent = button.parentElement;
            expect(buttonParent).toHaveStyle({ pointerEvents: "none" });
        });

        it("renders DefaultCard with only heading", () => {
            render(<Card.Default header={{ heading: TEST_HEADING }} />);
            expect(screen.getByText(TEST_HEADING)).toBeInTheDocument();
        });

        it("renders DefaultCard with only description", () => {
            render(<Card.Default header={{ description: TEST_DESCRIPTION }} />);
            expect(screen.getByText(TEST_DESCRIPTION)).toBeInTheDocument();
        });

        it("renders DefaultCard with only trailingAction", () => {
            render(
                <Card.Default
                    header={{
                        heading: TEST_HEADING,
                        trailingAction: <button>Primary Action</button>,
                    }}
                />
            );
            expect(screen.getByText("Primary Action")).toBeInTheDocument();
        });

        it("renders DefaultCard with only trailingActionSecondary", () => {
            render(
                <Card.Default
                    header={{
                        heading: TEST_HEADING,
                        trailingActionSecondary: <button>Secondary</button>,
                    }}
                />
            );
            expect(screen.getByText("Secondary")).toBeInTheDocument();
        });

        it("applies disabled prop to DefaultCard header when state is disabled", () => {
            render(
                <Card.Default
                    state={CardState.disabled}
                    header={{
                        heading: TEST_HEADING,
                        description: TEST_DESCRIPTION,
                    }}
                />
            );
            expect(screen.getByText(TEST_HEADING)).toBeInTheDocument();
            expect(screen.getByText(TEST_DESCRIPTION)).toBeInTheDocument();
        });

        it("passes isDisabled to DefaultCard content when state is disabled", () => {
            const rawContent = "Raw text content";
            render(
                <Card.Default
                    state={CardState.disabled}
                    header={{ heading: TEST_HEADING }}
                    content={rawContent}
                />
            );
            expect(screen.getByText(rawContent)).toBeInTheDocument();
        });

        it("renders ImageCard with active state", () => {
            const { container } = render(
                <Card.Image
                    state={CardState.active}
                    imageSrc={TEST_IMAGE_URL}
                    heading={TEST_HEADING}
                />
            );
            const cardElement = container.firstChild as HTMLElement;
            expect(cardElement).toBeInTheDocument();
        });

        it("renders ImageCard with only heading", () => {
            render(
                <Card.Image imageSrc={TEST_IMAGE_URL} heading={TEST_HEADING} />
            );
            expect(screen.getByText(TEST_HEADING)).toBeInTheDocument();
        });

        it("renders ImageCard with only description", () => {
            render(
                <Card.Image
                    imageSrc={TEST_IMAGE_URL}
                    description={TEST_DESCRIPTION}
                />
            );
            expect(screen.getByText(TEST_DESCRIPTION)).toBeInTheDocument();
        });

        it("renders ImageCard without footer", () => {
            render(
                <Card.Image imageSrc={TEST_IMAGE_URL} heading={TEST_HEADING} />
            );
            expect(screen.getByText(TEST_HEADING)).toBeInTheDocument();
        });

        it("applies disabled prop to ImageCard header when state is disabled", () => {
            render(
                <Card.Image
                    state={CardState.disabled}
                    imageSrc={TEST_IMAGE_URL}
                    heading={TEST_HEADING}
                    description={TEST_DESCRIPTION}
                />
            );
            expect(screen.getByText(TEST_HEADING)).toBeInTheDocument();
            expect(screen.getByText(TEST_DESCRIPTION)).toBeInTheDocument();
        });

        it("renders SlotCard with disabled state", () => {
            const { container } = render(
                <Card.Slot
                    state={CardState.disabled}
                    content={<div>Slot Content</div>}
                />
            );
            const cardElement = container.firstChild as HTMLElement;
            expect(cardElement).toHaveStyle(TEST_DISABLED_CURSOR);
        });

        it("passes isDisabled to SlotCard content when state is disabled", () => {
            const rawContent = "Slot raw text";
            render(
                <Card.Slot state={CardState.disabled} content={rawContent} />
            );
            expect(screen.getByText(rawContent)).toBeInTheDocument();
        });
    });

    describe("Text Truncation", () => {
        it("renders heading with truncation styles", () => {
            render(
                <Card.Default
                    header={{
                        heading:
                            "This is a very long heading that should be truncated",
                    }}
                />
            );
            // Check that heading text is rendered
            expect(
                screen.getByText(
                    "This is a very long heading that should be truncated"
                )
            ).toBeTruthy();
        });

        it("renders description with truncation styles", () => {
            render(
                <Card.Default
                    header={{
                        heading: "Test",
                        description:
                            "This is a very long description that should be truncated after three lines",
                    }}
                />
            );
            expect(
                screen.getByText(/This is a very long description/)
            ).toBeTruthy();
        });
    });

    describe("Card Layout", () => {
        it("renders header only card", () => {
            render(<Card.Default header={{ heading: "Header Only" }} />);
            expect(screen.getByText("Header Only")).toBeInTheDocument();
        });

        it("renders header and content only (no footer)", () => {
            render(
                <Card.Default
                    header={{ heading: "Header" }}
                    content={<div>Content</div>}
                />
            );
            expect(screen.getByText("Header")).toBeInTheDocument();
            expect(screen.getByText("Content")).toBeInTheDocument();
        });

        it("renders header and footer only (no content)", () => {
            render(
                <Card.Default
                    header={{ heading: "Header" }}
                    footer={<button>Action</button>}
                />
            );
            expect(screen.getByText("Header")).toBeInTheDocument();
            expect(screen.getByText("Action")).toBeInTheDocument();
        });

        it("renders complete card with all sections", () => {
            render(
                <Card.Default
                    header={{ heading: "Header" }}
                    content={<div>Content</div>}
                    footer={<button>Footer</button>}
                />
            );
            expect(screen.getByText("Header")).toBeInTheDocument();
            expect(screen.getByText("Content")).toBeInTheDocument();
            expect(screen.getByText("Footer")).toBeInTheDocument();
        });
    });

    describe("String literals for state", () => {
        it('accepts "default" as string literal', () => {
            const { container } = render(
                <Card.Default state="default" header={{ heading: "Test" }} />
            );
            expect(container.firstChild).toBeInTheDocument();
        });

        it('accepts "active" as string literal', () => {
            const { container } = render(
                <Card.Default state="active" header={{ heading: "Test" }} />
            );
            expect(container.firstChild).toBeInTheDocument();
        });

        it('accepts "disabled" as string literal', () => {
            const { container } = render(
                <Card.Default state="disabled" header={{ heading: "Test" }} />
            );
            expect(container.firstChild).toBeInTheDocument();
        });
    });

    describe("Accessibility", () => {
        it("renders with proper semantic structure", () => {
            const { container } = render(
                <Card.Default
                    header={{ heading: "Accessible Card" }}
                    content={<div>Content</div>}
                    footer={<button>Action</button>}
                />
            );

            expect(container.firstChild).toBeInstanceOf(HTMLDivElement);
        });

        it("image has proper alt text", () => {
            render(
                <Card.Image
                    imageSrc="https://example.com/image.jpg"
                    imageAlt="Descriptive alt text"
                    heading="Card"
                />
            );
            const imageElement = screen.getByAltText("Descriptive alt text");
            expect(imageElement).toBeInTheDocument();
        });
    });
});
