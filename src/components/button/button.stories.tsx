import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { ThemeProvider } from "../../providers/themeProvider";
import { Button } from "./button";

const meta: Meta<typeof Button> = {
  component: Button,
};

export default meta;
type Story = StoryObj<typeof Button>;

const Template = (args) => (
  <ThemeProvider>
    <Button {...args}>Button</Button>
  </ThemeProvider>
);

export const ButtonStory: Story = Template.bind({});
