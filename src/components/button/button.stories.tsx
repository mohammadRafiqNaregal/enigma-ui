import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { ThemeProvider } from "../../providers/themeProvider";
import { Button } from "./button";

const meta: Meta<typeof Button> = {
  component: Button,
};

export default meta;
type Story = StoryObj<typeof Button>;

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
