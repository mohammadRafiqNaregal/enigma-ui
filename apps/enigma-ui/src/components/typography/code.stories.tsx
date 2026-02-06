import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ThemeProvider } from "@providers/themeProvider";
import { Code } from "./typography";

const meta: Meta<typeof Code> = {
    title: "Components/Typography/Code",
    component: Code,
};

export default meta;

type CodeStory = StoryObj<typeof Code>;

export const CodePlayground: CodeStory = {
    render: (args) => (
        <ThemeProvider>
            <Code {...args}>console.log (This is a code)</Code>
        </ThemeProvider>
    ),
};
