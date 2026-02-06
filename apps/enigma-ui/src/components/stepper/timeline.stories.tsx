import React from "react";
import { MailOpenOutlined } from "@phonepe/enigma-ui-icons";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ThemeProvider } from "@providers/themeProvider";
import { Divider } from "@components/divider";
import { Row } from "@components/row";
import { Timeline } from "./timeline";
import {
    StepperStatus,
    ITimelineItemProps,
    StepperOrientation,
} from "./stepper.types";
const meta: Meta<typeof Timeline> = {
    title: "Components/Timeline",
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
        label: "Objective",
        status: "complete",
        description: "Involves defining the overall goals and objectives.",
    },
    {
        label: "Campaign Setup",
        status: "active",
        description: "Set up the basic parameters and structure.",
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

const defaultItemsWithoutStatus: ITimelineItemProps[] = [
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
                "- `status?`:active,default,completed\n" +
                "- `key?`: React.Key\n" +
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
                <Divider>Timeline </Divider>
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
            <Row justify={"center"}>
                <Divider>Timeline Horizontal Layout with custom icons</Divider>
                <Timeline
                    {...args}
                    items={itemsWithCustomIcons}
                    orientation={StepperOrientation.horizontal}
                />
                <Divider>Timeline Horizontal Layout with active step</Divider>
                <Timeline
                    {...args}
                    items={defaultItemsWithoutStatus}
                    current={3}
                    orientation={StepperOrientation.horizontal}
                />
                <Divider>Timeline Vertical Layout</Divider>
                <Timeline {...args} orientation={StepperOrientation.vertical} />
            </Row>
        </ThemeProvider>
    ),
};
