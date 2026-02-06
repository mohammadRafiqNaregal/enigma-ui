import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ThemeProvider } from "@providers/themeProvider";
import { Text } from "./typography";

const meta: Meta<typeof Text> = {
    title: "Components/Typography/Text",
    component: Text,
};

export default meta;

type TextStory = StoryObj<typeof Text>;

const textVariantsMapping = {
    "1": "16px",
    "2": "14px",
    "3": "12px",
};

export const TextPlayground: TextStory = {
    render: (args) => (
        <ThemeProvider>
            <Text {...args}>
                This is a Text ({textVariantsMapping[args.level || "1"]})
            </Text>
        </ThemeProvider>
    ),
};
