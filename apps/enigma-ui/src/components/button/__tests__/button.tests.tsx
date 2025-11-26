import React from "react";
import { StarFilled } from "@phonepe/enigma-ui-icons";
import { render, screen } from "@testing-library/react";
import {
    PointerEventsCheckLevel,
    userEvent,
} from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { Size } from "../../../types/sizing";
import { Button } from "../button";
import { ButtonTypes } from "../button.types";

describe("render button variants", () => {
    test("Renders Primary button with large size", () => {
        render(<Button type={ButtonTypes.primary} size={Size.large} />);
        const buttonElement = screen.getByRole("button");
        expect(buttonElement).toBeInTheDocument();
    });
    test("Renders Primary button with default size", () => {
        render(<Button type={ButtonTypes.primary} size="medium" />);
        const buttonElement = screen.getByRole("button");
        expect(buttonElement).toBeInTheDocument();
    });
    test("Renders default button with large size", () => {
        render(<Button type="secondary" size={Size.large} />);
        const buttonElement = screen.getByRole("button");
        expect(buttonElement).toBeInTheDocument();
    });

    test("Renders Tonal button", () => {
        render(<Button type="tonal" />);
        const buttonElement = screen.getByRole("button");
        expect(buttonElement).toBeInTheDocument();
    });

    test("Renders Link button", () => {
        render(<Button type="hyperlink" />);
        const buttonElement = screen.getByRole("button");
        expect(buttonElement).toBeInTheDocument();
    });

    test("Renders Text button", () => {
        render(<Button type="tertiary" />);
        const buttonElement = screen.getByRole("button");
        expect(buttonElement).toBeInTheDocument();
    });

    test("Renders Primary button with icon", () => {
        render(
            <Button
                type={ButtonTypes.primary}
                size="medium"
                icon={<StarFilled data-testid="start-icon" />}
            >
                Icon
            </Button>
        );
        const buttonElement = screen.getByRole("button");
        expect(buttonElement).toBeInTheDocument();

        const textElement = screen.getByText("Icon");
        expect(textElement).toBeInTheDocument();

        const iconElement = screen.getByTestId("start-icon");
        expect(iconElement).toBeInTheDocument();
    });

    test("Renders Primary button with icon loading", () => {
        render(
            <Button
                type={ButtonTypes.primary}
                size="medium"
                icon={<StarFilled />}
                loading
            />
        );
        const buttonElement = screen.getByRole("button");
        expect(buttonElement).toBeInTheDocument();

        const iconElement = screen.getByRole("img", { name: /loading/ });
        expect(iconElement).toBeInTheDocument();
    });

    test("Renders Primary button with loading no icon", () => {
        render(
            <Button type={ButtonTypes.primary} size="medium" loading>
                Loading
            </Button>
        );
        const buttonElement = screen.getByRole("button");
        expect(buttonElement).toBeInTheDocument();

        const textElement = screen.queryByText("Loading");
        expect(textElement).not.toBeVisible();

        const iconElement = screen.getByRole("img", { name: /loading/ });
        expect(iconElement).toBeInTheDocument();
    });

    test("Click event handling", async () => {
        const user = userEvent.setup();

        const handleClick = jest.fn();
        render(<Button onClick={handleClick} />);
        const buttonElement = screen.getByRole("button");
        expect(buttonElement).not.toBeNull();
        if (buttonElement) {
            // Click the button and check if the click event is handled
            await user.click(buttonElement);
            expect(handleClick).toBeCalledTimes(1);
        }
    });
});

describe("Disabled Button", () => {
    test("Render disabled button", () => {
        render(<Button disabled />);
        const buttonElement = screen.getByRole("button");
        expect(buttonElement).toBeInTheDocument();
    });

    test("Disallowed click on disabled button", async () => {
        const user = userEvent.setup({
            pointerEventsCheck: PointerEventsCheckLevel.Never,
        });

        const handleClick = jest.fn();
        render(<Button disabled onClick={handleClick} />);
        const buttonElement = screen.getByRole("button");
        expect(buttonElement).not.toBeNull();
        if (buttonElement) {
            // Attempt to click the disabled button, no click event should be handled
            await user.click(buttonElement);
            expect(handleClick).toBeCalledTimes(0);
        }
    });
});
