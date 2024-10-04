import React from "react";
import { MailOpenOutlined } from "@phonepe/enigma-ui-icons";
import type { Meta, StoryObj } from "@storybook/react";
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

const defaultItemsWithoutStatus: ITimelineItemProps[] = [
    {
        label: "Title 1",
        description: "Description",
    },
    {
        label: "Title 2",
        description: "Description",
    },
    {
        label: "Title 1",
        description: "Description",
    },
    {
        label: "Title 1",
        description: "Description",
    },
    {
        label: "Title 1",
        description: "Description",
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
                <Divider>Timeline Horizontal Layout with active step</Divider>
                <Timeline
                    {...args}
                    items={defaultItemsWithoutStatus}
                    activeStep={3}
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
                <Divider>Timeline Vertical Layout</Divider>
                <Timeline {...args} orientation={StepperOrientation.vertical} />
            </Row>
        </ThemeProvider>
    ),
};
