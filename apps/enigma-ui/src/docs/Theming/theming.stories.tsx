import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ThemeProvider } from "@providers/themeProvider";
import { ConsumerTokens } from "@type/tokens";
import { DeepPartial } from "@type/utils";
import { Checkbox } from "@components/checkbox";
import { TokensUsageTable } from "./tokensUsageTable";

const meta: Meta<typeof ThemeProvider> = {
    title: "Docs/Theming",
    component: ThemeProvider,
    tags: ["hidden"],
};

export default meta;
type Story = StoryObj<typeof ThemeProvider>;

const globalTokens: DeepPartial<ConsumerTokens> = {
    color: {
        core: {
            primary: "red",
        },
    },
};

const componentTokens: DeepPartial<ConsumerTokens> = {
    color: {
        Avatar: {
            avatarBgFill1: "blue",
        },
    },
};

export const ThemeTokens: Story = {
    render: (args) => {
        return (
            <ThemeProvider {...args}>
                <TokensUsageTable />
            </ThemeProvider>
        );
    },
};

export const BasicUsage: Story = {
    render: (args) => {
        return (
            <ThemeProvider {...args} tokens={globalTokens}>
                <Checkbox>Basic Usage</Checkbox>
            </ThemeProvider>
        );
    },
};

export const GlobalTokensUsage: Story = {
    render: (args) => {
        return (
            <ThemeProvider {...args} tokens={globalTokens}>
                <Checkbox>Global Tokens usage</Checkbox>
            </ThemeProvider>
        );
    },
};

export const ComponentTokensUsage: Story = {
    render: (args) => {
        return (
            <ThemeProvider {...args} tokens={componentTokens}>
                <Checkbox>Component Tokens usage</Checkbox>
            </ThemeProvider>
        );
    },
};

export const NestedThemeUsage: Story = {
    render: (args) => {
        return (
            <ThemeProvider
                {...args}
                tokens={{
                    color: {
                        core: {
                            primary: "orange",
                        },
                    },
                }}
            >
                <Checkbox>Parent Checkbox</Checkbox>

                <div>
                    <ThemeProvider
                        tokens={{
                            color: {
                                core: {
                                    primary: "blue",
                                },
                            },
                        }}
                    >
                        <Checkbox>Nested Checkbox</Checkbox>
                    </ThemeProvider>
                </div>
            </ThemeProvider>
        );
    },
};
