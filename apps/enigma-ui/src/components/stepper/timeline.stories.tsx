import React from "react";
import { MailOpenOutlined } from "@phonepe/enigma-ui-icons";
import type { Meta, StoryObj } from "@storybook/react";
import { ThemeProvider } from "@providers/themeProvider";
import { Divider } from "@components/divider";
import { Row } from "@components/row";
import { Timeline } from "./timeline";
import {
    StepperOrientation,
    StepperStatus,
    ITimelineItemProps,
} from "./stepper.types";
const meta: Meta<typeof Timeline> = {
    title: "Timeline",
    component: Timeline,
};

export default meta;

type Story = StoryObj<typeof Timeline>;
const itemsWithCustomIcons: ITimelineItemProps[] = [
    {
        label: "Custom Icon",
        description: "Timeline Description active status",
        status: StepperStatus.active,
        icon: <MailOpenOutlined size="large" color="green" />,
    },
    {
        label: <h2 style={{ margin: "0" }}>Custom Title</h2>,
        status: StepperStatus.active,
        description: "Timeline pending status",
    },
    {
        label: <h2 style={{ margin: "0" }}>Custom Title</h2>,
        status: StepperStatus.complete,
        description: <p style={{ margin: "0" }}>Paragraph tag used</p>,
    },
];

const defaultItems: ITimelineItemProps[] = [
    {
        label: "Title 1",
        status: "complete",
        description: "Completed State",
    },
    {
        label: "Title 2",
        status: "active",
        description: "Active State",
    },
    {
        label: "Title 1",
        status: "default",
        description: "Default State",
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
                "- `style?`: CSSProperties\n" +
                "- `status?`:active,default,completed\n",
        },
        orientation: {
            description: "To specify the direction of the timeline",
            control: {
                type: "radio",
            },
            options: [
                StepperOrientation.horizontal,
                StepperOrientation.vertical,
            ],
            defaultValue: { summary: "horizontal" },
        },
        className: {
            description: "Additional class to Timeline	",
        },
        style: {
            description: "Additional styles to Timeline",
        },
    },
    args: {
        items: defaultItems,
    },
    render: (args) => (
        <ThemeProvider>
            <Row>
                <Divider>Timeline Horizontal Layout</Divider>
                <Timeline {...args} />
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
                <Divider>Timeline Horizontal Layout with custom icons</Divider>
                <Timeline {...args} items={itemsWithCustomIcons} />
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
                <Divider>Timeline Vertical Layout</Divider>
                <Timeline {...args} orientation="vertical" />
            </Row>
        </ThemeProvider>
    ),
};
