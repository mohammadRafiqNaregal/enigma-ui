import React, { useState } from "react";
import { Flex } from "antd";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ThemeProvider } from "@providers/themeProvider";
import { Title, Text } from "@components/typography";
import { StepIndicator } from "./stepIndicator";
import type {
    IStepIndicatorProps,
    StepIndicatorStatusType,
} from "./stepIndicator.types";
import { STEP_INDICATOR_STATUS } from "./stepIndicator.constants";

const meta: Meta<typeof StepIndicator> = {
    title: "Components/StepIndicator",
    component: StepIndicator,
    argTypes: {
        size: {
            control: { type: "select" },
            defaultValue: "small",
        },
    },
    parameters: {
        docs: {
            title: "StepIndicator Component",
            whenToUse: [
                "To display series of discrete tasks",
                "To display the status of each individual task in the series",
                "To navigate between each task",
            ],
            importList: [
                "StepIndicator",
                "IStepIndicatorProps",
                "IStepIndicatorItem",
                "StepIndicatorStatusType",
            ],
            usage: `
const [current, setCurrent] = useState<number>(0);
const items = [
    { key: "step1", title: "Step 1", description: "Step 1 description", onClick: () => setCurrent(0) },
    { key: "step2", title: "Step 2", description: "Step 2 description", onClick: () => setCurrent(1) },
];

<StepIndicator items={items} current={current} />
`,
        },
    },
};

export default meta;
type Story = StoryObj<typeof StepIndicator>;

const render = (args: IStepIndicatorProps) => (
    <ThemeProvider>
        <StepIndicator {...args} />
    </ThemeProvider>
);

export const PlayGround: Story = {
    render,
    args: {
        current: 2,
        items: [
            {
                id: "step1",
                title: "Objective",
                description:
                    "Involves defining the overall goals and objectives.",
            },
            {
                id: "step2",
                title: "Campaign Setup",
                description: "Set up the basic parameters and structure.",
            },
            {
                id: "step3",
                title: "Targeting",
                description: "Define your target audience and demographics.",
            },
            {
                id: "step4",
                title: "Build Experience",
                description: "Create the content and design.",
            },
            {
                id: "step5",
                title: "Review & Publish",
                description:
                    "Review and finalize your campaign before publishing it.",
            },
        ],
    },
};

export const SizeVariants: Story = {
    render: ({ items }) => (
        <Flex gap={24} vertical>
            <div>
                <Title level={4}>Small</Title>
                <StepIndicator items={items} size="small" />
            </div>
            <div>
                <Title level={4}>Medium</Title>
                <StepIndicator items={items?.slice(0, 4)} size="medium" />
            </div>
            <div>
                <Title level={4}>Large</Title>
                <StepIndicator items={items?.slice(0, 3)} size="large" />
            </div>
        </Flex>
    ),
    args: {
        current: 2,
        items: [
            {
                id: "step1",
                title: "Objective",
                description:
                    "Involves defining the overall goals and objectives.",
            },
            {
                id: "step2",
                title: "Campaign Setup",
                description: "Set up the basic parameters and structure.",
            },
            {
                id: "step3",
                title: "Targeting",
                description: "Define your target audience and demographics.",
            },
            {
                id: "step4",
                title: "Build Experience",
                description: "Create the content and design.",
            },
            {
                id: "step5",
                title: "Review & Publish",
                description:
                    "Review and finalize your campaign before publishing it.",
            },
        ],
    },
};

export const ItemLevelStatus: Story = {
    render,
    args: {
        // prettier-ignore
        items: [
            { id: "step1", title: "Completed Item", status: "complete", description: "Completed item desc", },
            { id: "step2", title: "Active Item", status: "active", description: "active item desc", },
            { id: "step3", title: "Pending Item", status: "pending", description: "Pending item status", },
            { id: "step4", title: "Default Item", status: "test" as StepIndicatorStatusType, description: "Fallback 'Default' styling for explicitly set unsupported status", },
            { id: "step5", title: "Error Item", status: "error", description: "error item desc", },
        ],
    },
};

export const TruncationBehavior: Story = {
    args: { noIcon: true },
    render: ({ noIcon }) => {
        const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);

        const longDesc =
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua";
        const longTitle =
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, Lorem ipsum dolor sit amet";

        const items = new Array(7).fill(0).map((_, idx) => ({
            id: `step${idx + 1}`,
            title: longTitle,
            description: longDesc,
            onClick: () => setCurrentStepIdx(idx),
        }));

        return (
            <ThemeProvider>
                <StepIndicator
                    items={items}
                    noIcon={noIcon}
                    current={currentStepIdx}
                />
            </ThemeProvider>
        );
    },
};

export const ContainerScroll: Story = {
    render: () => {
        const items = new Array(10).fill(0).map((num, idx) => ({
            id: `step${idx}`,
            title: `Step ${idx}`,
        }));
        return (
            <ThemeProvider>
                <StepIndicator items={items} />
            </ThemeProvider>
        );
    },
};

export const ItemOnClick: Story = {
    render: () => {
        const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);

        const items = [1, 2, 3, 4, 5].map((num, idx) => ({
            id: `step${num}`,
            title: `Step ${num}`,
            onClick: () => setCurrentStepIdx(idx),
        }));

        return (
            <ThemeProvider>
                <StepIndicator items={items} current={currentStepIdx} />
            </ThemeProvider>
        );
    },
};

export const CurrentPropBehavior: Story = {
    args: {
        items: [
            { id: "step1", title: "Step 1" },
            { id: "step2", title: "Step 2" },
            {
                id: "step3",
                title: "Step 3",
                status: "error",
                description:
                    "Explicitly set error status which cannot be overriden by current prop",
            },
            { id: "step4", title: "Step 4" },
            { id: "step5", title: "Step 5" },
        ],
        current: 3,
    },
    render: (args) => {
        return (
            <ThemeProvider>
                <StepIndicator {...args} />

                <Title level={4}>Current prop behavior</Title>
                <ul style={{ marker: "decimal" }}>
                    {[
                        `All steps before active step will be marked with status "${STEP_INDICATOR_STATUS.complete}".`,
                        `All steps after active step will be marked with status "${STEP_INDICATOR_STATUS.pending}".`,
                        `This behavior can be overridden by the usage of "status" key in "StepIndicatorItem".`,
                        `"current" prop will have no effect on StepIndicator items in which "status" key is defined. For example: Step 3 in above example.`,
                    ].map((info, index) => (
                        <li key={index}>
                            <Text>{info}</Text>
                        </li>
                    ))}
                </ul>
            </ThemeProvider>
        );
    },
};
