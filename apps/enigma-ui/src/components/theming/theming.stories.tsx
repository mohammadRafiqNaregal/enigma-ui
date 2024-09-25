import React, { useContext, useMemo } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { flatten } from "flat";
import { ThemeProvider } from "@providers/themeProvider";
import { EnigmaContext } from "@providers/enigmaContext";
import { ConsumerTokens } from "@type/tokens";
import { DeepPartial } from "@type/utils";
import { ITableColumn, Table } from "@components/table";
import { Checkbox } from "@components/checkbox";

const meta: Meta<typeof ThemeProvider> = {
    title: "Theming",
    component: ThemeProvider,
    tags: ["hidden"],
};

export default meta;
type Story = StoryObj<typeof ThemeProvider>;

interface IToken {
    token: string;
    value: string | number;
    id: number;
}

const tableColumns: ITableColumn<IToken>[] = [
    {
        id: "token",
        title: "Token",
        dataKey: "token",
    },
    {
        id: "default-value",
        title: "Default Value",
        renderer: ({ value }) => {
            return (
                <div
                    style={{
                        display: "flex",
                        gap: "12px",
                    }}
                >
                    <div
                        style={{
                            width: "20px",
                            height: "20px",
                            backgroundColor: CSS.supports(
                                "color",
                                value as string
                            )
                                ? (value as string)
                                : undefined,
                        }}
                    ></div>
                    <span>{value}</span>
                </div>
            );
        },
    },
];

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
        const tokens = useContext(EnigmaContext);

        const consumerTokens = useMemo(
            () =>
                Object.entries(
                    flatten<ConsumerTokens, Record<string, string | number>>(
                        tokens
                    )
                ).map(([token, value], index) => ({
                    token,
                    value,
                    id: index,
                })),
            [tokens]
        );

        return (
            <ThemeProvider {...args}>
                <Table<IToken>
                    data={consumerTokens}
                    columns={tableColumns}
                    rowUniqueKey="id"
                ></Table>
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
