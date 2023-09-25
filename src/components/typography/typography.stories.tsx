import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Space, theme } from "antd";
import { TitleProps } from "antd/es/typography/Title";
import { ThemeProvider } from "@providers/themeProvider";
import { Title, Text, Link } from "./typography";
const { useToken } = theme;

const meta: Meta<typeof Text> = {
    title: "Typography",
};

export default meta;

type LinkStory = StoryObj<typeof Link>;
type TitleStory = StoryObj<typeof Title>;
type TextStory = StoryObj<typeof Text>;

const LinkStory: LinkStory = {
    render: () => (
        <ThemeProvider>
            <Space direction="vertical">
                <Link>Link</Link>
                <Link caption>Link (Caption)</Link>
            </Space>
        </ThemeProvider>
    ),
};

const TextStory: TextStory = {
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
const TitleWithFontSize: React.FC<TitleProps> = ({
    children,
    level,
    ...rest
}) => {
    const { token } = useToken();
    return (
        <Title level={level} {...rest}>
            {children} ({token[`fontSizeHeading${level || 1}`]}px)
        </Title>
    );
};

const TitleStory: TitleStory = {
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

const LinkInteractive: LinkStory = {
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
            <div
                style={{
                    marginTop: 150,
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                }}
            >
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
            </div>
        </ThemeProvider>
    ),
};

const TextInteractive: TextStory = {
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
            <div
                style={{
                    marginTop: 150,
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                }}
            >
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
            </div>
        </ThemeProvider>
    ),
};

const TitleInteractive: TitleStory = {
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

export {
    LinkStory as Link,
    TextStory as Text,
    TitleStory as Title,
    LinkInteractive,
    TextInteractive,
    TitleInteractive,
};
