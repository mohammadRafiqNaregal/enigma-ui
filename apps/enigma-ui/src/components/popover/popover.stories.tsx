import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@components/button";
import { Text } from "@components/typography";
import { Popover } from "./popover";

const meta: Meta<typeof Popover> = {
    title: "Popover",
    component: Popover,
};
const buttonWidth = 110;
const popoverContent = (
    <div>
        <Text level={1}>The content of the Popover</Text>
    </div>
);

export default meta;
type Story = StoryObj<typeof Popover>;

export const PlayGround: Story = {
    render: (args) => (
        <div
            style={{
                height: "100px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            <Popover {...args} content={popoverContent}>
                <Button>Click me</Button>
            </Popover>
        </div>
    ),
};

export const Placements: Story = {
    render: () => (
        <div
            style={{
                marginInlineStart: "200px",
            }}
        >
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-around",
                    width: buttonWidth * 3,
                    marginInlineStart: buttonWidth,
                    whiteSpace: "nowrap",
                }}
            >
                <Popover placement="topLeft" content={popoverContent}>
                    <Button>Top Start</Button>
                </Popover>
                <Popover placement="top" content={popoverContent}>
                    <Button>Top</Button>
                </Popover>
                <Popover placement="topRight" content={popoverContent}>
                    <Button>Top End</Button>
                </Popover>
            </div>
            <div
                style={{
                    width: buttonWidth,
                    float: "inline-start",
                    display: "flex",
                    gap: "8px",
                    flexDirection: "column",
                }}
            >
                <Popover placement="leftTop" content={popoverContent}>
                    <Button>Left Start</Button>
                </Popover>
                <Popover placement="left" content={popoverContent}>
                    <Button>Left</Button>
                </Popover>
                <Popover placement="leftBottom" content={popoverContent}>
                    <Button>Left End</Button>
                </Popover>
            </div>
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    width: buttonWidth,
                    gap: "8px",
                    marginInlineStart: buttonWidth * 4,
                }}
            >
                <Popover placement="rightTop" content={popoverContent}>
                    <Button>Right Start</Button>
                </Popover>
                <Popover placement="right" content={popoverContent}>
                    <Button>Right</Button>
                </Popover>
                <Popover placement="rightBottom" content={popoverContent}>
                    <Button>Right End</Button>
                </Popover>
            </div>
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-around",
                    width: buttonWidth * 3,
                    marginInlineStart: buttonWidth,
                    clear: "both",
                    whiteSpace: "nowrap",
                }}
            >
                <Popover placement="bottomLeft" content={popoverContent}>
                    <Button>Bottom Start</Button>
                </Popover>
                <Popover placement="bottom" content={popoverContent}>
                    <Button>Bottom</Button>
                </Popover>
                <Popover placement="bottomRight" content={popoverContent}>
                    <Button>Bottom End</Button>
                </Popover>
            </div>
        </div>
    ),
};

export const DifferentTriggerMethods: Story = {
    render: () => (
        <div
            style={{
                height: "100px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "10px",
            }}
        >
            <Popover content={popoverContent}>
                <Button>Click me</Button>
            </Popover>
            <Popover content={popoverContent} trigger="focus">
                <Button>Focus me</Button>
            </Popover>
            <Popover content={popoverContent} trigger="hover">
                <Button>Hover me</Button>
            </Popover>
        </div>
    ),
};
