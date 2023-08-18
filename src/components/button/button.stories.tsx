import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { ThemeProvider } from "../../providers/themeProvider";
import { Button } from "./button";

const meta: Meta<typeof Button> = {
  component: Button,
};

export default meta;
type Story = StoryObj<typeof Button>;

/*
 *👇 Render functions are a framework specific feature to allow you control on how the component renders.
 * See https://storybook.js.org/docs/react/api/csf
 * to learn how to use render functions.
 */
export const Primary: Story = {
  render: () => (
    <ThemeProvider>
      <Button
        disabled={false}
        onClick={(e) => {
          console.log("clicked");
        }}
      >
        Click
      </Button>
    </ThemeProvider>
  ),
};
