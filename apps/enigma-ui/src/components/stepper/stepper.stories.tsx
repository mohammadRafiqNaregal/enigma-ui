import React from "react";
import { MailOpenOutlined } from "@phonepe/enigma-ui-icons";
import type { Meta, StoryObj } from "@storybook/react";
import { ThemeProvider } from "@providers/themeProvider";
import { Divider } from "@components/divider";
import { Row } from "@components/row";
import { Stepper } from "./stepper";
import {
    IStepperItemProps,
    StepperOrientation,
    StepperStatus,
} from "./stepper.types";

const meta: Meta<typeof Stepper> = {
    title: "Stepper",
    component: Stepper,
};

export default meta;

type Story = StoryObj<typeof Stepper>;
const itemsWithCustomIcons: IStepperItemProps[] = [
    {
        label: "Custom Icon",
        description: "Stepper Description active status",
        status: StepperStatus.active,
        icon: <MailOpenOutlined size="large" color="green" />,
    },
    {
        label: <h2 style={{ margin: "0" }}>Custom Title</h2>,
        status: StepperStatus.active,
        description: "StepperDescription pending status",
    },
    {
        label: <h2 style={{ margin: "0" }}>Custom Title</h2>,
        status: StepperStatus.complete,
        description: <p style={{ margin: "0" }}>Paragraph tag used</p>,
    },
];

const defaultItems: IStepperItemProps[] = [
    {
        label: "Objective",
        status: "complete",
        description: "Involves defining the overall goals and objectives.",
    },
    {
        label: "Campaign Setup",
        status: "pending",
        description: "Set up the basic parameters and structure.",
    },
    {
        label: "Targeting",
        status: "error",
        description: "Define your target audience and demographics.",
    },
    {
        label: "Build Experience",
        status: "active",
        description: "Create the content and design for your campaign.",
    },
    {
        label: "Review & Publish",
        status: "default",
        description: "Review and finalize your campaign before publishing it.",
    },
];

const defaultItemsWithoutStatus: IStepperItemProps[] = [
    {
        label: "Objective",
        description: "Involves defining the overall goals and objectives.",
    },
    {
        label: "Campaign Setup",
        description: "Set up the basic parameters and structure.",
    },
    {
        label: "Targeting",
        description: "Define your target audience and demographics.",
    },
    {
        label: "Build Experience",
        description: "Create the content and design.",
    },
    {
        label: "Review & Publish",
        description: "Review and finalize your campaign before publishing it.",
    },
];
export const PlayGround: Story = {
    argTypes: {
        items: {
            description:
                "Individual step in the component containing the following properties:\n\n" +
                "- `label?`: ReactNode\n" +
                "- `description?`: ReactNode\n" +
                "- `icon?`: ReactNode\n" +
                "- `key?`: React.Key\n" +
                "- `onClick`:()=>void\n" +
                "- `status?`:active,default,pending,error,completed\n" +
                "- `className?`: string\n" +
                "- `style?`: CSSProperties\n",
        },
    },
    args: {
        items: defaultItems,
    },
    render: (args) => (
        <ThemeProvider>
            <Row>
                <Divider>Stepper Horizontal Layout</Divider>
                <Stepper {...args} />
            </Row>
        </ThemeProvider>
    ),
};

export const Custom: Story = {
    args: {
        items: itemsWithCustomIcons,
    },
    render: (args) => (
        <ThemeProvider>
            <Row>
                <Divider>Stepper Horizontal Layout with custom icons</Divider>
                <Stepper {...args} items={itemsWithCustomIcons} />
                <Divider>Stepper Horizontal Layout with active step</Divider>
                <Stepper
                    {...args}
                    items={defaultItemsWithoutStatus}
                    current={3}
                />
            </Row>
        </ThemeProvider>
    ),
};

export const Vertical: Story = {
    args: {
        items: defaultItems,
    },
    render: (args) => (
        <ThemeProvider>
            <Row>
                <Divider>Stepper Vertical Layout</Divider>
                <Stepper {...args} orientation={StepperOrientation.vertical} />
            </Row>
        </ThemeProvider>
    ),
};
