import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { HeartFilled } from "@phonepe/enigma-ui-icons";
import { ThemeProvider } from "@providers/themeProvider";
import { Badge } from "./badge";

const meta: Meta<typeof Badge> = {
    title: "Components/Badge",
    component: Badge,
    tags: ["autodocs"],
    parameters: {
        docs: {
            title: "Badge Component",
            description: `The Badge component is used to highlight small bits of information such as status or count.`,
            whenToUse: [
                "To indicate status (success, warning, error).",
                "To annotate UI elements with labels.",
                "To show counts or indicators in navigation.",
            ],
            importList: ["Badge"],
            usage: `<Badge label="Default" />`,
        },
    },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const PlayGround: Story = {
    args: {
        size: "xxsmall",
        label: "Badge",
    },
    render: (args) => (
        <ThemeProvider>
            <Badge {...args} />
        </ThemeProvider>
    ),
};

export const Default: Story = {
    render: () => (
        <ThemeProvider>
            <Badge label="Default" />
        </ThemeProvider>
    ),
};

export const Outline: Story = {
    render: () => (
        <ThemeProvider>
            <Badge label="Outline" variant="outline" />
        </ThemeProvider>
    ),
};

export const WithIcon: Story = {
    render: () => (
        <div style={{ display: "flex", gap: 16 }}>
            <Badge
                label="Badge"
                variant="outline"
                icon={<HeartFilled size="small" />}
            />
            <Badge
                label="Badge"
                variant="solid"
                icon={<HeartFilled size="small" />}
            />
        </div>
    ),
};

export const Sizes: Story = {
    render: () => {
        const badgeTypes = [
            "neutral",
            "error",
            "info",
            "primary",
            "success",
            "warning",
        ] as const;

        const badgeSizes = ["xxsmall", "xsmall", "small"] as const;
        return (
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                {badgeSizes.map((size) => (
                    <div
                        key={size}
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 20,
                        }}
                    >
                        <div style={{ marginBottom: 8, fontWeight: "bold" }}>
                            {size.toUpperCase()}
                        </div>
                        <div style={{ display: "flex", gap: 16 }}>
                            {badgeTypes.map((type) => (
                                <Badge
                                    key={`${size}-${type}-outlined`}
                                    type={type}
                                    size={size}
                                    label="Badge"
                                    variant="outline"
                                />
                            ))}
                        </div>

                        <div style={{ display: "flex", gap: 16 }}>
                            {badgeTypes.map((type) => (
                                <Badge
                                    key={`${size}-${type}-outlined`}
                                    type={type}
                                    size={size}
                                    label="Badge"
                                    variant="solid"
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        );
    },
};
