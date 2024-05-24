import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Divider } from "@components/divider";
import { Title } from "@components/typography";
import { ThemeProvider } from "@providers/themeProvider";
import { UserIcon, XCloseIcon } from "@src/assets/icons";
import { Tag } from "./tag";

const meta: Meta<typeof Tag> = {
    title: "Tag",
    component: Tag,
};

export default meta;

type Story = StoryObj<typeof Tag>;
const sampleText = "Label";
const closeAlertText = "Close icon clicked";
const tags = ["enigma", "mysterious", "puzzling"];

export const PlayGround: Story = {
    args: {
        closeIcon: true,
        onClose: () => alert(closeAlertText),
        prefix: <UserIcon width={16} height={16} />,
    },
    render: (args) => (
        <ThemeProvider>
            <div>
                <Tag {...args}>{sampleText}</Tag>
            </div>
        </ThemeProvider>
    ),
};

export const States: Story = {
    render: () => (
        <ThemeProvider>
            <Title level={3}>Default</Title>
            {tags.map((tag) => (
                <Tag key={`default-${tag}`}>{tag}</Tag>
            ))}

            <Divider></Divider>

            <Title level={3}>With Closable</Title>
            {tags.map((tag) => (
                <Tag
                    key={`closable-${tag}`}
                    closeIcon
                    onClose={() => alert(closeAlertText)}
                >
                    {tag}
                </Tag>
            ))}

            <Divider></Divider>

            <Title level={3}>With Prefix</Title>
            {tags.map((tag) => (
                <Tag
                    key={`prefix-${tag}`}
                    closeIcon
                    onClose={() => alert(closeAlertText)}
                    prefix={<UserIcon width={16} height={16} />}
                >
                    {tag}
                </Tag>
            ))}

            <Divider></Divider>

            <Title level={3}>With Custom closeIcon</Title>
            {tags.map((tag) => (
                <Tag
                    key={`custom-close-${tag}`}
                    closeIcon={<XCloseIcon width={14} height={14} />}
                    onClose={() => alert(closeAlertText)}
                    prefix={<UserIcon width={16} height={16} />}
                >
                    {tag}
                </Tag>
            ))}
            <Divider></Divider>

            <Title level={3}>With onClick Callback</Title>
            <Tag
                closeIcon
                prefix={<UserIcon width={16} height={16} />}
                onClose={() => alert(closeAlertText)}
                onClick={() => alert("Clicked")}
            >
                enigma
            </Tag>
        </ThemeProvider>
    ),
};
