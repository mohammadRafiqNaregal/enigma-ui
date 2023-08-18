import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import { ThemeProvider } from "../../providers/themeProvider";
import { defaultTheme } from "../../themes/default";
import { Button } from "./button";

test("renders button with Click", () => {
  render(
    <ThemeProvider theme={defaultTheme}>
      <Button
        onClick={(e) => {
          console.log("clicked");
        }}
      >
        Click
      </Button>
    </ThemeProvider>
  );
  const buttonElement = screen.getByText("Click");
  expect(buttonElement).toBeInTheDocument();
});

test("fires onClick callback", () => {
  const onClickMock = jest.fn();
  render(
    <ThemeProvider theme={defaultTheme}>
      <Button onClick={onClickMock}>Click</Button>
    </ThemeProvider>
  );
  const buttonElement = screen.getByText("Click");

  fireEvent.click(buttonElement);
  expect(onClickMock).toHaveBeenCalled();
});
