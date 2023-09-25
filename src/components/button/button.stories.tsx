import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { ThemeProvider } from "@providers/themeProvider";
import { Button } from "./button";

const meta: Meta<typeof Button> = {
    title: "Button",
    component: Button,
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
    render: () => (
        <ThemeProvider>
            <Button>Button</Button>
        </ThemeProvider>
    ),
};
