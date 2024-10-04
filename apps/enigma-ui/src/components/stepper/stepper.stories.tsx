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
        status: "active",
        description: "Active State",
    },
    {
        label: "Title 1",
        status: "default",
        description: "Default State",
    },
];

const defaultItemsWithoutStatus: IStepperItemProps[] = [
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
                <Divider>Stepper Vertical Layout</Divider>
                <Stepper {...args} orientation={StepperOrientation.vertical} />
            </Row>
        </ThemeProvider>
    ),
};
