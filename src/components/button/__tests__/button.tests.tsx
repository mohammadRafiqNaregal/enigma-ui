import "@testing-library/jest-dom";
import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { ThemeProvider } from "@providers/themeProvider";
import { Button } from "../button";

test("renders button with Click", () => {
    render(
        <ThemeProvider>
            <Button onClick={() => {}}>Click</Button>
        </ThemeProvider>
    );
    const buttonElement = screen.getByText("Click");
    expect(buttonElement).toBeInTheDocument();
});

test("fires onClick callback", () => {
    const onClickMock = jest.fn();
    render(
        <ThemeProvider>
            <Button onClick={onClickMock}>Click</Button>
        </ThemeProvider>
    );
    const buttonElement = screen.getByText("Click");

    fireEvent.click(buttonElement);
    expect(onClickMock).toHaveBeenCalled();
});
