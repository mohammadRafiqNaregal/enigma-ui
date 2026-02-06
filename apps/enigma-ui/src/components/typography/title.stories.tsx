import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ThemeProvider } from "@providers/themeProvider";
import { Title } from "./typography";

const meta: Meta<typeof Title> = {
    title: "Components/Typography/Title",
    component: Title,
};

export default meta;

type TitleStory = StoryObj<typeof Title>;

const titleVariantsMapping = {
    "1": "32px",
    "2": "24px",
    "3": "20px",
    "4": "16px",
    "5": "14px",
    "6": "12px",
};

export const TitlePlayground: TitleStory = {
    render: (args) => (
        <ThemeProvider>
            <Title {...args}>
                This is a Header ({titleVariantsMapping[args.level || "1"]})
            </Title>
        </ThemeProvider>
    ),
};
