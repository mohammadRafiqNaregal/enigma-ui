import React from "react";
import styled from "@emotion/styled";
import type { Meta, StoryObj } from "@storybook/react";
import { Space } from "antd";
import { TitleProps } from "antd/es/typography/Title";
import { ThemeProvider } from "@providers/themeProvider";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { Title, Text, Link } from "./typography";

const CenterAlignedContainer = styled.div`
    margin-top: 150px;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
`;

const meta: Meta<typeof Text> = {
    title: "Typography",
};

export default meta;

type LinkStory = StoryObj<typeof Link>;
type TitleStory = StoryObj<typeof Title>;
type TextStory = StoryObj<typeof Text>;

export const LinkSimple: LinkStory = {
    render: () => (
        <ThemeProvider>
            <Space direction="vertical">
                <Link>Link</Link>
                <Link caption>Link (Caption)</Link>
            </Space>
        </ThemeProvider>
    ),
};

export const TextSimple: TextStory = {
    render: () => (
        <ThemeProvider>
            <Space direction="vertical">
                <Text>default</Text>
                <Text type="secondary">secondary</Text>
                <Text type="success">success</Text>
                <Text type="warning">warning</Text>
                <Text type="danger">danger</Text>
                <Text disabled>disabled</Text>
                <Text mark>mark</Text>
                <Text code>code</Text>
                <Text keyboard>keyboard</Text>
                <Text underline>underline</Text>
                <Text delete>delete</Text>
                <Text strong>strong</Text>
                <Text italic>italic</Text>
                <Text copyable>copyable</Text>
                <Text caption>Caption / FootNote</Text>
            </Space>
        </ThemeProvider>
    ),
};

/**
 * Display rendered font size along with text
 */
export const TitleWithFontSize: React.FC<TitleProps> = ({
    children,
    level,
    ...rest
}) => {
    const token = useEnigmaToken();
    return (
        <Title level={level} {...rest}>
            {children} ({token[`fontSizeHeading${level || 1}`]}px)
        </Title>
    );
};

export const TitleSimple: TitleStory = {
    render: () => (
        <ThemeProvider>
            <Space direction="vertical">
                <TitleWithFontSize>h1. Ant Design</TitleWithFontSize>
                <TitleWithFontSize level={2}>h2. Ant Design</TitleWithFontSize>
                <TitleWithFontSize level={3}>h3. Ant Design</TitleWithFontSize>
                <TitleWithFontSize level={4}>h4. Ant Design</TitleWithFontSize>
                <TitleWithFontSize level={5}>h5. Ant Design</TitleWithFontSize>
            </Space>
        </ThemeProvider>
    ),
};

const CommonArgTypes = {
    disabled: {
        controls: {
            type: "boolean",
        },
    },
    copyable: {
        controls: {
            type: "boolean",
        },
    },
    mark: {
        controls: {
            type: "boolean",
        },
    },
    code: {
        controls: {
            type: "boolean",
        },
    },
    keyboard: {
        controls: {
            type: "boolean",
        },
    },
    underline: {
        controls: {
            type: "boolean",
        },
    },
    delete: {
        controls: {
            type: "boolean",
        },
    },
    italic: {
        controls: {
            type: "boolean",
        },
    },
    hidden: {
        controls: {
            type: "boolean",
        },
    },
};

const CommonArgs = {
    disabled: false,
    mark: false,
    code: false,
    keyboard: false,
    underline: false,
    delete: false,
    italic: false,
    copyable: false,
    hidden: false,
};

export const LinkInteractive: LinkStory = {
    argTypes: {
        ...CommonArgTypes,
        type: {
            control: {
                type: "radio",
            },
            options: [undefined, "secondary", "success", "warning", "danger"],
        },
        strong: {
            controls: {
                type: "boolean",
            },
        },
        caption: {
            controls: {
                type: "boolean",
            },
        },
    },
    args: {
        ...CommonArgs,
        type: undefined,
        strong: false,
        caption: false,
    },
    render: (args) => (
        <ThemeProvider>
            <CenterAlignedContainer>
                <Link style={{ width: "33%", textAlign: "justify" }} {...args}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                    ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    Duis aute irure dolor in reprehenderit in voluptate velit
                    esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
                    occaecat cupidatat non proident, sunt in culpa qui officia
                    deserunt mollit anim id est laborum.
                </Link>
            </CenterAlignedContainer>
        </ThemeProvider>
    ),
};

export const TextInteractive: TextStory = {
    argTypes: {
        ...CommonArgTypes,
        type: {
            control: {
                type: "radio",
            },
            options: [undefined, "secondary", "success", "warning", "danger"],
        },
        strong: {
            controls: {
                type: "boolean",
            },
        },
        caption: {
            controls: {
                type: "boolean",
            },
        },
    },
    args: {
        ...CommonArgs,
        type: undefined,
        strong: false,
        caption: false,
    },
    render: (args) => (
        <ThemeProvider>
            <CenterAlignedContainer>
                <Text style={{ width: "33%", textAlign: "justify" }} {...args}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                    ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    Duis aute irure dolor in reprehenderit in voluptate velit
                    esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
                    occaecat cupidatat non proident, sunt in culpa qui officia
                    deserunt mollit anim id est laborum.
                </Text>
            </CenterAlignedContainer>
        </ThemeProvider>
    ),
};

export const TitleInteractive: TitleStory = {
    argTypes: {
        level: {
            control: {
                type: "radio",
            },
            options: [undefined, 1, 2, 3, 4, 5],
        },
        ...CommonArgTypes,
    },
    args: {
        level: undefined,
        ...CommonArgs,
    },
    render: (args) => (
        <ThemeProvider>
            <TitleWithFontSize {...args}>This is a header</TitleWithFontSize>
        </ThemeProvider>
    ),
};
