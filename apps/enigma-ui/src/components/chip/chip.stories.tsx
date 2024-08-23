import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Divider } from "antd";
import { XCircleOutlined } from "@phonepe/enigma-ui-icons";
import { ThemeProvider } from "@providers/themeProvider";
import Typography from "@components/typography/typography";
import { UserIcon } from "@assets/icons";
import { Chip } from "./index";

const ChipGroup = Chip.Group;

const meta: Meta<typeof Chip> = {
    title: "Chip",
    component: Chip,
};

export default meta;
type Story = StoryObj<typeof Chip>;

const chipClicked = "Chip Clicked";
const closeClicked = "Close Clicked";

export const PlayGround: Story = {
    args: {
        size: "medium",
    },
    render: (args) => (
        <ThemeProvider>
            <Chip {...args}>Default</Chip>
        </ThemeProvider>
    ),
};

export const States: Story = {
    render: () => (
        <ThemeProvider>
            <Typography.Title level={3}>Default</Typography.Title>
            <Chip
                onClick={() => {
                    alert(chipClicked);
                }}
            >
                Label
            </Chip>
            <Divider />
            <Typography.Title level={3}>Default Selected</Typography.Title>
            <Chip
                onClick={() => {
                    alert(chipClicked);
                }}
                defaultSelected
            >
                Label
            </Chip>
            <Divider />
            <Typography.Title level={3}>Disabled</Typography.Title>
            <Chip
                onClick={() => {
                    alert(chipClicked);
                }}
                disabled
            >
                Label
            </Chip>
            <Divider />
            <Typography.Title level={3}>
                With default closeIcon
            </Typography.Title>
            <Chip
                closeIcon
                onClose={() => {
                    alert(closeClicked);
                }}
            >
                Label
            </Chip>
            <Divider />
            <Typography.Title level={3}>With prefix</Typography.Title>
            <Chip prefix={<UserIcon width={16} height={16} />}>Label</Chip>
            <Divider />
            <Typography.Title level={3}>
                With closeIcon and prefix
            </Typography.Title>
            <Chip
                closeIcon
                prefix={<UserIcon width={16} height={16} />}
                onClose={() => {
                    alert(closeClicked);
                }}
            >
                Label
            </Chip>
            <Divider />
            <Typography.Title level={3}>
                With custom closeIcon and prefix
            </Typography.Title>
            <Chip
                closeIcon={<XCircleOutlined width={16} height={16} />}
                prefix={<UserIcon width={16} height={16} />}
                onClose={() => {
                    alert(closeClicked);
                }}
            >
                Label
            </Chip>
            <Divider />
            <Typography.Title level={3}>
                With onClick and onClose on chip and closeIcon respectively
            </Typography.Title>
            <Chip
                onClick={() => {
                    alert(chipClicked);
                }}
                onClose={() => {
                    alert(closeClicked);
                }}
                closeIcon
            >
                Label
            </Chip>
            <Divider />
        </ThemeProvider>
    ),
};

const options = [
    { label: "Apple", value: "Apple" },
    { label: "Pear", value: "Pear" },
    { label: "Orange", value: "Orange" },
];

export const Group: Story = {
    render: () => {
        const [smallSelected, setSmallSelected] = useState([]);
        const [mediumSelected, setMediumSelected] = useState([]);
        const [largeSelected, setLargeSelected] = useState([]);

        return (
            <ThemeProvider>
                <Typography.Title level={3}>size: small</Typography.Title>
                <ChipGroup
                    options={options.map((item) => ({
                        ...item,
                        size: "small",
                    }))}
                    onChange={(e, values) => setSmallSelected(values)}
                />
                <br />
                <Typography.Title
                    level={5}
                >{`Options selected: [ ${smallSelected.join(", ")} ]`}</Typography.Title>
                <Divider />

                <Typography.Title level={3}>size: medium</Typography.Title>
                <ChipGroup
                    options={options}
                    onChange={(e, values) => setMediumSelected(values)}
                />
                <br />
                <Typography.Title
                    level={5}
                >{`Options selected: [ ${mediumSelected.join(", ")} ]`}</Typography.Title>
                <Divider />

                <Typography.Title level={3}>size: large</Typography.Title>
                <ChipGroup
                    options={options.map((item) => ({
                        ...item,
                        size: "large",
                    }))}
                    onChange={(e, values) => setLargeSelected(values)}
                />
                <br />
                <Typography.Title
                    level={5}
                >{`Options selected: [ ${largeSelected.join(", ")} ]`}</Typography.Title>
            </ThemeProvider>
        );
    },
};
