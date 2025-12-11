import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Flex, Divider } from "antd";
import {
    UserOutlined,
    KebabMenuVerticalOutlined,
    EditOutlined,
    LinkExternalOutlined,
    CopyOutlined,
} from "@phonepe/enigma-ui-icons";
import { ThemeProvider } from "@providers/themeProvider";
import { Button } from "@components/button";
import { Text } from "@components/typography";
import { Badge } from "@components/badge";
import { Tooltip } from "@components/tooltip";
import Card from "./card"; // Compound component import

const tooltipButtonStyle = { justifyContent: "flex-start" };

const TooltipContent = (
    <Flex vertical gap={2}>
        <Button
            type="tertiary"
            icon={<EditOutlined size="small" />}
            style={tooltipButtonStyle}
        >
            Edit
        </Button>
        <Button
            type="tertiary"
            icon={<LinkExternalOutlined size="small" />}
            style={tooltipButtonStyle}
        >
            View
        </Button>
        <Button
            type="tertiary"
            icon={<CopyOutlined size="small" />}
            style={tooltipButtonStyle}
        >
            Duplicate
        </Button>
    </Flex>
);

const meta: Meta<typeof Card.Default> = {
    title: "Components/Card",
    component: Card.Default,
    tags: ["autodocs"],
    parameters: {
        docs: {
            title: "Card Component",
            description: `The Card component is a versatile container that displays content in a structured format. It comes in three variants: Default Card (with header and footer), Image Card (with image and text), and Slot Card (minimal, custom content).`,
            whenToUse: [
                "To display related information in a contained, organized format.",
                "To create a visual hierarchy and group content logically.",
                "To present actionable items with buttons or links in the footer.",
                "To showcase visual content like images with descriptive text.",
            ],
            importList: ["Card"],
            usage: `// Default Card with header and footer
<Card.Default
  header={{
    leadingIcon: <UserOutlined size="medium" />,
    heading: "Card Heading",
    description: "Card description",
    trailingAction: <Badge label="New" />,
  }}
  content={<Text>Card content goes here</Text>}
  footer={<Button type="primary">Action</Button>}
/>

// Image Card
<Card.Image
  imageSrc="https://example.com/image.jpg"
  imageAlt="Description"
  heading="Image Card"
  description="With image and text"
  footer={<Button>View</Button>}
/>

// Slot Card (custom content)
<Card.Slot
  content={<div>Any custom content</div>}
/>`,
        },
    },
};

export default meta;
type Story = StoryObj<typeof Card.Default>;

export const DefaultCard: Story = {
    render: () => (
        <ThemeProvider>
            <Card.Default
                width="600px"
                header={{
                    leadingIcon: <UserOutlined size="medium" />,
                    heading: "Card Heading",
                    description: "This is a description for the card.",
                    trailingAction: (
                        <Badge label="New" type="warning" size="xxsmall" />
                    ),
                    trailingActionSecondary: (
                        <Tooltip
                            title={TooltipContent}
                            placement="bottom"
                            trigger="click"
                            theme="light"
                        >
                            <Button
                                type="tertiary"
                                icon={
                                    <KebabMenuVerticalOutlined size="small" />
                                }
                            />
                        </Tooltip>
                    ),
                }}
                content={
                    <Flex vertical gap={16}>
                        <Text>
                            This is the card content area. You can add any
                            content here such as text, images, or other
                            components.
                        </Text>
                        <Flex vertical gap={8}>
                            <Text type="secondary">Status: In Progress</Text>
                            <Text type="secondary">
                                Last updated: 2 hours ago
                            </Text>
                        </Flex>
                    </Flex>
                }
                footer={
                    <Flex gap={12}>
                        <Button type="tertiary">Cancel</Button>
                        <Button type="primary">Save</Button>
                    </Flex>
                }
            />
        </ThemeProvider>
    ),
};

export const ImageCard: Story = {
    render: () => (
        <ThemeProvider>
            <Card.Image
                width="320px"
                imageSrc="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&auto=format&fit=crop"
                imageAlt="Mountain landscape"
                heading="Mountain Peak Adventure"
                description="Stunning mountain vista at sunrise with breathtaking views"
                footer={
                    <Flex gap={12}>
                        <Button type="tertiary">Share</Button>
                        <Button type="secondary">View Details</Button>
                    </Flex>
                }
            />
        </ThemeProvider>
    ),
};

export const SlotCard: Story = {
    render: () => (
        <ThemeProvider>
            <Card.Slot
                width="400px"
                content={
                    <Flex vertical gap={16}>
                        <Text strong>Custom Content Card</Text>
                        <Text>
                            This is a slot card - a minimal card that accepts
                            any custom content without header or footer
                            structure. Perfect for flexible layouts.
                        </Text>
                        <Flex gap={8}>
                            <Badge label="Flexible" type="info" size="xsmall" />
                            <Badge
                                label="Custom"
                                type="primary"
                                size="xsmall"
                            />
                            <Badge
                                label="Minimal"
                                type="neutral"
                                size="xsmall"
                            />
                        </Flex>
                    </Flex>
                }
            />
        </ThemeProvider>
    ),
};

export const CardStates: Story = {
    render: () => (
        <ThemeProvider>
            <Flex vertical gap={36}>
                <Flex vertical gap={16}>
                    <Text strong>Default Card States</Text>
                    <Flex gap={16}>
                        <Card.Default
                            width="280px"
                            state="default"
                            header={{
                                heading: "Default State",
                                description: "Hover to see shadow",
                            }}
                            content={
                                <Text>
                                    This card has default state with hover
                                    effect
                                </Text>
                            }
                            footer={<Button type="secondary">Action</Button>}
                        />
                        <Card.Default
                            width="280px"
                            state="active"
                            header={{
                                heading: "Active State",
                                description: "Background is highlighted",
                            }}
                            content={<Text>This card has active state</Text>}
                            footer={<Button type="secondary">Action</Button>}
                        />
                        <Card.Default
                            width="280px"
                            state="disabled"
                            header={{
                                heading: "Disabled State",
                                description: "No hover effect",
                            }}
                            content={
                                <Text disabled>This card is disabled</Text>
                            }
                            footer={
                                <Button type="secondary" disabled>
                                    Action
                                </Button>
                            }
                        />
                    </Flex>
                </Flex>

                <Flex vertical gap={16}>
                    <Text strong>Image Card States</Text>
                    <Flex gap={16}>
                        <Card.Image
                            width="280px"
                            state="default"
                            imageSrc="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&auto=format&fit=crop"
                            imageAlt="Mountain"
                            heading="Default State"
                            description="Hover to see shadow"
                            footer={<Button type="secondary">View</Button>}
                        />
                        <Card.Image
                            width="280px"
                            state="active"
                            imageSrc="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&auto=format&fit=crop"
                            imageAlt="Forest"
                            heading="Active State"
                            description="Background highlighted"
                            footer={<Button type="secondary">View</Button>}
                        />
                        <Card.Image
                            width="280px"
                            state="disabled"
                            imageSrc="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&auto=format&fit=crop"
                            imageAlt="Beach"
                            heading="Disabled State"
                            description="No hover effect"
                            footer={
                                <Button type="secondary" disabled>
                                    View
                                </Button>
                            }
                        />
                    </Flex>
                </Flex>

                <Flex vertical gap={16}>
                    <Text strong>Slot Card States</Text>
                    <Flex gap={16}>
                        <Card.Slot
                            width="280px"
                            state="default"
                            content={
                                <Flex vertical gap={8}>
                                    <Text strong>Default State</Text>
                                    <Text>Hover to see shadow effect</Text>
                                </Flex>
                            }
                        />
                        <Card.Slot
                            width="280px"
                            state="active"
                            content={
                                <Flex vertical gap={8}>
                                    <Text strong>Active State</Text>
                                    <Text>Background is highlighted</Text>
                                </Flex>
                            }
                        />
                        <Card.Slot
                            width="280px"
                            state="disabled"
                            content={
                                <Flex vertical gap={8}>
                                    <Text strong disabled>
                                        Disabled State
                                    </Text>
                                    <Text disabled>No hover effect</Text>
                                </Flex>
                            }
                        />
                    </Flex>
                </Flex>

                <Divider />

                {/* Guidelines for Disabled State */}
                <Flex vertical gap={16}>
                    <Text strong level={1}>
                        How Disabled State Works
                    </Text>
                    <Text type="secondary">
                        When you set <code>state=&quot;disabled&quot;</code> on
                        a Card, content owned by Card (for ex. Header texts) are
                        automatically disabled, <br /> while user-provided
                        components (Enigma Text, Enigma Button) require explicit{" "}
                        <code>disabled</code> props.
                    </Text>

                    <Flex vertical gap={24}>
                        {/* Auto Disabled */}
                        <Flex vertical gap={12}>
                            <Text strong level={2}>
                                ✅ Auto-Disabled by Card
                            </Text>
                            <Flex gap={16}>
                                <Card.Default
                                    width="280px"
                                    state="disabled"
                                    header={{
                                        leadingIcon: (
                                            <UserOutlined size="medium" />
                                        ),
                                        heading: "Auto-disabled heading",
                                        description:
                                            "Auto-disabled description",
                                    }}
                                    content="Raw text string is auto-disabled"
                                />
                                <Flex vertical gap={8} style={{ flex: 1 }}>
                                    <Text type="secondary">
                                        • Header heading & description
                                    </Text>
                                    <Text type="secondary">
                                        • Raw text strings in content
                                    </Text>
                                </Flex>
                            </Flex>
                        </Flex>

                        {/* Manual Disabled */}
                        <Flex vertical gap={12}>
                            <Text strong level={2}>
                                ⚠️ Requires Explicit <code>disabled</code> Prop
                            </Text>
                            <Flex gap={16}>
                                <Card.Default
                                    width="280px"
                                    state="disabled"
                                    header={{
                                        heading: "Wrong ❌",
                                    }}
                                    content={
                                        <Text>
                                            Enigma Text component stays black
                                            (missing disabled prop)
                                        </Text>
                                    }
                                    footer={
                                        <Button type="secondary">
                                            Not disabled properly
                                        </Button>
                                    }
                                />
                                <Card.Default
                                    width="280px"
                                    state="disabled"
                                    header={{
                                        heading: "Correct ✅",
                                    }}
                                    content={
                                        <Text disabled>
                                            Enigma Text component with disabled
                                            prop
                                        </Text>
                                    }
                                    footer={
                                        <Button type="secondary" disabled>
                                            Properly disabled
                                        </Button>
                                    }
                                />
                            </Flex>
                            <Text type="secondary">
                                Enigma components (Text, Button, etc.) need
                                explicit <code>disabled</code> prop
                            </Text>
                        </Flex>
                    </Flex>
                </Flex>
            </Flex>
        </ThemeProvider>
    ),
};

export const Examples: Story = {
    render: () => (
        <ThemeProvider>
            <Flex vertical gap={24}>
                {/* Image Card Grid Section */}
                <Flex vertical gap={16}>
                    <Text strong level={1}>
                        Image Card Grid
                    </Text>
                    <Text type="secondary">4 Cards in a Row</Text>
                    <Flex gap={16} wrap="nowrap">
                        <Card.Image
                            imageSrc="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&auto=format&fit=crop"
                            imageAlt="Mountain landscape"
                            heading="Mountain Peak"
                            description="Stunning mountain vista at sunrise"
                            footer={
                                <Flex gap={12}>
                                    <Button type="tertiary">Share</Button>
                                    <Button type="secondary">View</Button>
                                </Flex>
                            }
                        />
                        <Card.Image
                            imageSrc="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&auto=format&fit=crop"
                            imageAlt="Forest path"
                            heading="Forest Trail"
                            description="Peaceful woodland walking path"
                            footer={
                                <Flex gap={12}>
                                    <Button type="tertiary">Share</Button>
                                    <Button type="secondary">View</Button>
                                </Flex>
                            }
                        />
                        <Card.Image
                            imageSrc="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&auto=format&fit=crop"
                            imageAlt="Beach sunset"
                            heading="Ocean View"
                            description="Tropical beach at golden hour"
                            footer={
                                <Flex gap={12}>
                                    <Button type="tertiary">Share</Button>
                                    <Button type="secondary">View</Button>
                                </Flex>
                            }
                        />
                        <Card.Image
                            imageSrc="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400&auto=format&fit=crop"
                            imageAlt="Starry night sky"
                            heading="Starry Night"
                            description="Milky Way over mountain peaks"
                            footer={
                                <Flex gap={12}>
                                    <Button type="tertiary">Share</Button>
                                    <Button type="secondary">View</Button>
                                </Flex>
                            }
                        />
                    </Flex>
                </Flex>

                <Divider />

                {/* Trailing Actions Section */}
                <Flex vertical gap={16}>
                    <Text strong level={1}>
                        Trailing Action Examples
                    </Text>
                    <Flex vertical gap={24}>
                        <Card.Default
                            width="400px"
                            header={{
                                leadingIcon: <UserOutlined size="medium" />,
                                heading: "Scenario 1",
                                description:
                                    "Two trailing actions (Badge + Button Icon)",
                                trailingAction: (
                                    <Badge
                                        label="Premium"
                                        type="success"
                                        size="xxsmall"
                                    />
                                ),
                                trailingActionSecondary: (
                                    <Tooltip
                                        title={TooltipContent}
                                        placement="bottom"
                                        trigger="click"
                                        theme="light"
                                    >
                                        <Button
                                            type="tertiary"
                                            icon={
                                                <KebabMenuVerticalOutlined size="small" />
                                            }
                                        />
                                    </Tooltip>
                                ),
                            }}
                            footer={
                                <Flex gap={12}>
                                    <Button type="tertiary">Cancel</Button>
                                    <Button type="secondary">Save</Button>
                                </Flex>
                            }
                        />

                        <Card.Default
                            width="400px"
                            header={{
                                leadingIcon: <UserOutlined size="medium" />,
                                heading: "Scenario 2",
                                description:
                                    "Single trailing action (Button Icon only)",
                                trailingAction: (
                                    <Tooltip
                                        title={TooltipContent}
                                        placement="bottom"
                                        trigger="click"
                                        theme="light"
                                    >
                                        <Button
                                            type="tertiary"
                                            icon={
                                                <KebabMenuVerticalOutlined size="small" />
                                            }
                                        />
                                    </Tooltip>
                                ),
                            }}
                            footer={
                                <Flex gap={12}>
                                    <Button type="tertiary">Cancel</Button>
                                    <Button type="secondary">Apply</Button>
                                </Flex>
                            }
                        />

                        <Card.Default
                            width="400px"
                            header={{
                                leadingIcon: <UserOutlined size="medium" />,
                                heading: "Scenario 3",
                                description: "No trailing actions",
                            }}
                            footer={
                                <Flex gap={12}>
                                    <Button type="tertiary">Cancel</Button>
                                    <Button type="secondary">Confirm</Button>
                                </Flex>
                            }
                        />

                        <Card.Default
                            width="400px"
                            header={{
                                leadingIcon: <UserOutlined size="medium" />,
                                heading: "Scenario 4",
                                description: "Two badges as trailing actions",
                                trailingAction: (
                                    <Badge
                                        label="Active"
                                        type="success"
                                        size="xxsmall"
                                    />
                                ),
                                trailingActionSecondary: (
                                    <Badge
                                        label="Verified"
                                        type="info"
                                        size="xxsmall"
                                    />
                                ),
                            }}
                            footer={
                                <Flex gap={12}>
                                    <Button type="tertiary">Dismiss</Button>
                                    <Button type="secondary">Details</Button>
                                </Flex>
                            }
                        />
                    </Flex>
                </Flex>

                <Divider />

                {/* Header + Footer Only Section */}
                <Flex vertical gap={16}>
                    <Text strong level={1}>
                        Default Card with Header + Footer (No Content)
                    </Text>
                    <Card.Default
                        width="400px"
                        header={{
                            leadingIcon: <UserOutlined size="medium" />,
                            heading: "Quick Action Card",
                            description: "Perform actions without content area",
                            trailingAction: (
                                <Badge
                                    label="New"
                                    type="primary"
                                    size="xxsmall"
                                />
                            ),
                        }}
                        footer={
                            <Flex gap={12}>
                                <Button type="tertiary">Cancel</Button>
                                <Button type="primary">Execute</Button>
                            </Flex>
                        }
                    />
                </Flex>

                <Divider />

                {/* Header + Content Only Section */}
                <Flex vertical gap={16}>
                    <Text strong level={1}>
                        Default Card with Header + Content (No Footer)
                    </Text>
                    <Card.Default
                        width="400px"
                        header={{
                            leadingIcon: <UserOutlined size="medium" />,
                            heading: "Information Card",
                            description: "Display information without actions",
                            trailingAction: (
                                <Badge
                                    label="Info"
                                    type="info"
                                    size="xxsmall"
                                />
                            ),
                        }}
                        content={
                            <Flex vertical gap={12}>
                                <Text>
                                    This card contains information that does not
                                    require any action from the user. It is
                                    perfect for displaying read-only content.
                                </Text>
                            </Flex>
                        }
                    />
                </Flex>

                <Divider />

                {/* Footer Button Combinations Section */}
                <Flex vertical gap={16}>
                    <Text strong level={1}>
                        Footer Button Combinations
                    </Text>
                    <Text type="secondary">
                        Footer supports up to 3 buttons in any combination of
                        Primary, Secondary, and Tertiary types. <br /> Buttons
                        are arranged right-to-left by priority: Primary
                        (rightmost) → Secondary (middle) → Tertiary (leftmost).
                    </Text>
                    <Flex vertical gap={24}>
                        <Card.Default
                            width="400px"
                            header={{
                                leadingIcon: <UserOutlined size="medium" />,
                                heading: "Scenario 1",
                                description: "Primary only (right-aligned)",
                            }}
                            footer={<Button type="primary">Confirm</Button>}
                        />

                        <Card.Default
                            width="400px"
                            header={{
                                leadingIcon: <UserOutlined size="medium" />,
                                heading: "Scenario 2",
                                description:
                                    "Tertiary + Primary (right to left)",
                            }}
                            footer={
                                <Flex gap={12}>
                                    <Button type="tertiary">Cancel</Button>
                                    <Button type="primary">Save</Button>
                                </Flex>
                            }
                        />

                        <Card.Default
                            width="400px"
                            header={{
                                leadingIcon: <UserOutlined size="medium" />,
                                heading: "Scenario 3",
                                description:
                                    "Secondary + Primary (right to left)",
                            }}
                            footer={
                                <Flex gap={12}>
                                    <Button type="secondary">Save Draft</Button>
                                    <Button type="primary">Submit</Button>
                                </Flex>
                            }
                        />

                        <Card.Default
                            width="400px"
                            header={{
                                leadingIcon: <UserOutlined size="medium" />,
                                heading: "Scenario 4",
                                description:
                                    "Tertiary + Secondary (right to left)",
                            }}
                            footer={
                                <Flex gap={12}>
                                    <Button type="tertiary">Cancel</Button>
                                    <Button type="secondary">Export</Button>
                                </Flex>
                            }
                        />

                        <Card.Default
                            width="400px"
                            header={{
                                leadingIcon: <UserOutlined size="medium" />,
                                heading: "Scenario 5",
                                description:
                                    "Tertiary + Secondary + Primary(right to left)",
                            }}
                            footer={
                                <Flex gap={12}>
                                    <Button type="tertiary">Cancel</Button>
                                    <Button type="secondary">Save Draft</Button>
                                    <Button type="primary">Complete</Button>
                                </Flex>
                            }
                        />
                    </Flex>
                </Flex>

                <Divider />

                {/* Text Truncation Section */}
                <Flex vertical gap={16}>
                    <Text strong level={1}>
                        Text Truncation with Tooltip
                    </Text>
                    <Text type="secondary">
                        Heading truncates after 2 lines, description after 3
                        lines. Hover over truncated text to see full content in
                        tooltip.
                    </Text>

                    <Flex vertical gap={16}>
                        <Text strong level={2}>
                            Default Card - Text Truncation
                        </Text>
                        <Flex gap={16} wrap="wrap">
                            <Card.Default
                                width="400px"
                                header={{
                                    leadingIcon: <UserOutlined size="medium" />,
                                    heading:
                                        "This is a very long heading that will truncate after two lines of text to maintain a clean card layout",
                                    description:
                                        "This is a very long description that will truncate after three lines of text. The description provides additional context about the card content and will show a tooltip when you hover over it to see the full text content.",
                                    trailingAction: (
                                        <Badge
                                            label="New"
                                            type="primary"
                                            size="xxsmall"
                                        />
                                    ),
                                    trailingActionSecondary: (
                                        <Tooltip
                                            title={TooltipContent}
                                            placement="bottom"
                                            trigger="click"
                                            theme="light"
                                        >
                                            <Button
                                                type="tertiary"
                                                icon={
                                                    <KebabMenuVerticalOutlined size="small" />
                                                }
                                            />
                                        </Tooltip>
                                    ),
                                }}
                                content={
                                    <Text>
                                        Additional content in the card body
                                    </Text>
                                }
                                footer={
                                    <Button type="secondary">View More</Button>
                                }
                            />

                            <Card.Default
                                width="280px"
                                header={{
                                    heading: "Short heading",
                                    description: "Short description that fits",
                                    trailingAction: (
                                        <Badge
                                            label="Active"
                                            type="success"
                                            size="xxsmall"
                                        />
                                    ),
                                }}
                                content={<Text>No truncation needed here</Text>}
                                footer={
                                    <Button type="secondary">Action</Button>
                                }
                            />

                            <Card.Default
                                width="280px"
                                header={{
                                    heading:
                                        "Another extremely long heading that demonstrates the two-line truncation feature with ellipsis",
                                    description: "Normal description",
                                    trailingAction: (
                                        <Badge
                                            label="Pro"
                                            type="warning"
                                            size="xxsmall"
                                        />
                                    ),
                                    trailingActionSecondary: (
                                        <Badge
                                            label="Hot"
                                            type="error"
                                            size="xxsmall"
                                        />
                                    ),
                                }}
                                footer={
                                    <Button type="secondary">Action</Button>
                                }
                            />
                        </Flex>
                    </Flex>

                    <Divider />

                    <Flex vertical gap={16}>
                        <Text strong level={2}>
                            Image Card - Text Truncation
                        </Text>
                        <Flex gap={16} wrap="wrap">
                            <Card.Image
                                width="280px"
                                imageSrc="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=280&h=160&fit=crop"
                                imageAlt="Mountain landscape"
                                heading="This is a very long imageSrc card heading that will be truncated after two lines"
                                description="This is a very long description for the image card that will be truncated after three lines. Hover over to see the complete text in a tooltip. This demonstrates the dynamic text overflow detection."
                                footer={<Button type="primary">Explore</Button>}
                            />

                            <Card.Image
                                width="280px"
                                imageSrc="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=280&h=160&fit=crop"
                                imageAlt="Forest"
                                heading="Short title"
                                description="Brief description"
                                footer={<Button type="primary">View</Button>}
                            />
                        </Flex>
                    </Flex>
                </Flex>
            </Flex>
        </ThemeProvider>
    ),
};
