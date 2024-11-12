import React, { useMemo, useState } from "react";
import { MailOpenOutlined } from "@phonepe/enigma-ui-icons";
import type { Meta, StoryObj } from "@storybook/react";
import { ThemeProvider } from "@providers/themeProvider";
import { Divider } from "@components/divider";
import { Row } from "@components/row";
import { Button } from "@components/button";
import { Text, Title } from "@components/typography";
import { Alert } from "@components/alert";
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

export const CustomActiveStep: Story = {
    args: {
        items: defaultItems,
    },
    render: () => {
        const [activeStep, setActiveStep] = useState(0);

        const steps: IStepperItemProps[] = useMemo(
            () =>
                [1, 2, 3, 4, 5].map((step, index, steps) => {
                    const stepItem = {
                        label: `Step item ${step}`,
                        description: (
                            <Button
                                type="tonal"
                                onClick={() => setActiveStep(index)}
                            >
                                Set as active
                            </Button>
                        ),
                    };

                    if (index === Math.floor(steps.length / 2))
                        return {
                            ...stepItem,
                            description: (
                                <Text type="danger">
                                    I am not affected by `current` prop
                                </Text>
                            ),
                            status: StepperStatus.error,
                        };

                    if (index === activeStep)
                        return {
                            ...stepItem,
                            description: (
                                <Text type="success" level={2}>
                                    Active step
                                </Text>
                            ),
                        };

                    return stepItem;
                }),
            [activeStep]
        );

        return (
            <ThemeProvider>
                <Divider>Stepper custom active step</Divider>
                <Row
                    style={{
                        marginLeft: "5rem",
                    }}
                >
                    <Title level={4}>Current: {activeStep}</Title>
                </Row>
                <Row>
                    <Stepper items={steps} current={activeStep} />
                </Row>
                <Row
                    style={{
                        marginLeft: "5rem",
                    }}
                >
                    <Alert
                        closable={false}
                        type="info"
                        message="Current prop behavior"
                        description={[
                            `All steps before active step will be marked with status "${StepperStatus.complete}".`,
                            `This behavior can be overridden by the usage of "status" key in "StepperItem".`,
                            `"current" prop will have no effect on stepper items in which "status" key is defined. For example: Step 3 in above example.`,
                        ].map((info, index) => (
                            <div key={index}>
                                {index + 1}. {info}
                            </div>
                        ))}
                    ></Alert>
                </Row>
            </ThemeProvider>
        );
    },
};
