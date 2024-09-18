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
        label: "Title 1",
        status: "error",
        description: "Error State",
    },
    {
        label: "Title 2",
        status: "pending",
        description: "Pending State",
    },
    {
        label: "Title 1",
        status: "complete",
        description: "Completed State",
    },
    {
        label: "Title 1",
        status: "default",
        description: "Default State",
    },
    {
        label: "Title 1",
        status: "active",
        description: "Active State",
    },
];
export const PlayGround: Story = {
    parameters: {
        controls: {
            include: ["title", "orientation", "className", "style", "items"],
        },
    },

    argTypes: {
        title: {
            description: "Title of the step",
        },
        items: {
            description:
                "Individual step in the component containing the following properties:\n\n" +
                "- `key?`: React.Key\n" +
                "- `className?`: string\n" +
                "- `label?`: string\n" +
                "- `description?`: ReactNode\n" +
                "- `icon?`: ReactNode\n" +
                "- `onClick`:()=>void\n" +
                "- `style?`: CSSProperties\n" +
                "- `status?`:active,default,pending,error,completed\n",
        },
        orientation: {
            description: "To specify the direction of the stepper",
            control: {
                type: "radio",
            },
            options: [
                StepperOrientation.horizontal,
                StepperOrientation.vertical,
            ],
            defaultValue: { summary: StepperOrientation.horizontal },
        },
        className: {
            description: "Additional class to Steps	",
        },
        style: {
            description: "Additional styles to Steps",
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
                <Stepper {...args} orientation="vertical" />
            </Row>
        </ThemeProvider>
    ),
};
