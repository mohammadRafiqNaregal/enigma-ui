import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Divider } from "antd";
import { XCircleOutlined } from "@phonepe/enigma-ui-icons";
import { ThemeProvider } from "@providers/themeProvider";
import Typography from "@components/typography/typography";
import { UserIcon } from "@assets/icons";
import { OptionType } from "./chip.types";
import { Chip } from "./index";

const ChipGroup = Chip.Group;

const meta: Meta<typeof Chip> = {
    title: "Components/Chip",
    component: Chip,
};

export default meta;
type Story = StoryObj<typeof Chip>;

const chipClicked = "Chip Clicked";
const suffixClicked = "Suffix Clicked";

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
                selected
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
            <Typography.Title level={3}>With default suffix</Typography.Title>
            <Chip
                suffix
                onSuffixClick={() => {
                    alert(suffixClicked);
                }}
            >
                Label
            </Chip>
            <Divider />
            <Typography.Title level={3}>With prefix</Typography.Title>
            <Chip prefix={<UserIcon width={16} height={16} />}>Label</Chip>
            <Divider />
            <Typography.Title level={3}>
                With suffix and prefix
            </Typography.Title>
            <Chip
                suffix
                prefix={<UserIcon width={16} height={16} />}
                onSuffixClick={() => {
                    alert(suffixClicked);
                }}
            >
                Label
            </Chip>
            <Divider />
            <Typography.Title level={3}>
                With custom suffix and prefix
            </Typography.Title>
            <Chip
                suffix={<XCircleOutlined width={16} height={16} />}
                prefix={<UserIcon width={16} height={16} />}
                onSuffixClick={() => {
                    alert(suffixClicked);
                }}
            >
                Label
            </Chip>
            <Divider />
            <Typography.Title level={3}>
                With onClick and onSuffixClick on chip and suffix respectively
            </Typography.Title>
            <Chip
                onClick={() => {
                    alert(chipClicked);
                }}
                onSuffixClick={() => {
                    alert(suffixClicked);
                }}
                suffix
            >
                Label
            </Chip>
            <Divider />
            <Typography.Title level={3}>
                Selected Chip with suffix
            </Typography.Title>
            <Chip
                onClick={() => {
                    alert(chipClicked);
                }}
                onSuffixClick={() => {
                    alert(suffixClicked);
                }}
                suffix
                selectableWhenSuffix
            >
                Label
            </Chip>
        </ThemeProvider>
    ),
};

const options: OptionType[] = [
    { label: "Apple", value: "Apple" },
    { label: "Pear", value: "Pear" },
    { label: "Orange", value: "Orange" },
];

export const Group: Story = {
    render: () => {
        const [smallSelected, setSmallSelected] = useState([]);
        const [mediumSelected, setMediumSelected] = useState([]);
        const [largeSelected, setLargeSelected] = useState([]);
        const [multiple, setMultiple] = useState([]);
        const defaultOptions = options.map((item) => ({
            ...item,
            selected: true,
        }));
        const [defaultSelected, setDefaultSelected] = useState(
            defaultOptions.map((item) => item.value)
        );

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
                >{`Options selected: [ ${smallSelected.join(
                    ", "
                )} ]`}</Typography.Title>
                <Divider />

                <Typography.Title level={3}>size: medium</Typography.Title>
                <ChipGroup
                    options={options}
                    onChange={(e, values) => setMediumSelected(values)}
                />
                <br />
                <Typography.Title
                    level={5}
                >{`Options selected: [ ${mediumSelected.join(
                    ", "
                )} ]`}</Typography.Title>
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
                >{`Options selected: [ ${largeSelected.join(
                    ", "
                )} ]`}</Typography.Title>

                <Divider />

                <Typography.Title level={3}>
                    multiSelectable is false
                </Typography.Title>
                <ChipGroup
                    options={options.map((item) => ({
                        ...item,
                    }))}
                    multiple={false}
                    onChange={(e, values) => setMultiple(values)}
                />
                <Typography.Title
                    level={5}
                >{`Options selected: [ ${multiple.join(
                    ", "
                )} ]`}</Typography.Title>

                <Divider />

                <Typography.Title level={3}>
                    chips selected as default
                </Typography.Title>
                <ChipGroup
                    options={defaultOptions}
                    onChange={(e, values) => setDefaultSelected(values)}
                />
                <Typography.Title
                    level={5}
                >{`Options selected: [ ${defaultSelected.join(
                    ", "
                )} ]`}</Typography.Title>
            </ThemeProvider>
        );
    },
};
