import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ThemeProvider } from "@providers/themeProvider";
import { Collapsible } from "./collapsible";
import { CollapsibleProps } from "./collapsible.types";

const meta: Meta<typeof Collapsible> = {
    title: "Components/Collapsible",
    component: Collapsible,
};

export default meta;
type Story = StoryObj<typeof Collapsible>;

const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`;

const items: CollapsibleProps["items"] = [
    {
        key: "1",
        label: "This is panel header 1",
        children: <p>{text}</p>,
    },
    {
        key: "2",
        label: "This is panel header 2",
        children: <p>{text}</p>,
    },
    {
        key: "3",
        label: "This is panel header 3",
        children: <p>{text}</p>,
    },
];

export const PlayGround: Story = {
    render: (args) => (
        <ThemeProvider>
            <Collapsible items={items} {...args} />
        </ThemeProvider>
    ),
};

export const Disabled: Story = {
    render: () => (
        <ThemeProvider>
            <Collapsible items={items} disabled />
        </ThemeProvider>
    ),
};
