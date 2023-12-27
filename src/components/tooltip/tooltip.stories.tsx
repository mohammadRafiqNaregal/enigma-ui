import React from "react";
import { QuestionCircleOutlined } from "@ant-design/icons";
import styled from "@emotion/styled";
import type { Meta, StoryObj } from "@storybook/react";
import { Button as AntdButton } from "antd";
import { ThemeProvider } from "@providers/themeProvider";
import { Tooltip } from "./tooltip";

const customSupportText =
    "Tooltips are used to describe or identify an element. In most scenarios, tooltips help the user understand meaning, function or alt-text.";

const customTitle = "This is a tooltip";

const meta: Meta<typeof Tooltip> = {
    title: "Tooltip",
    component: Tooltip,
};

const buttonWidth = 110;
const Button = styled(AntdButton)`
    width: 110px;
    margin: 4px;
`;

export default meta;
type Story = StoryObj<typeof Tooltip>;

export const PlayGround: Story = {
    args: {
        placement: "bottom",
        arrow: true,
        title: customTitle,
    },
    render: (args) => (
        <ThemeProvider>
            <div
                style={{
                    width: "600px",
                    height: "300px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <Tooltip {...args} className="dawda">
                    <QuestionCircleOutlined />
                </Tooltip>
            </div>
        </ThemeProvider>
    ),
};

export const Default: Story = {
    render: () => (
        <ThemeProvider>
            <div style={{ position: "absolute", top: "80px", left: "200px" }}>
                <div
                    style={{
                        marginInlineStart: buttonWidth,
                        whiteSpace: "nowrap",
                    }}
                >
                    <Tooltip placement="topLeft" title={customTitle}>
                        <Button>Top Start</Button>
                    </Tooltip>
                    <Tooltip placement="top" title={customTitle}>
                        <Button>Top</Button>
                    </Tooltip>
                    <Tooltip placement="topRight" title={customTitle}>
                        <Button>Top End</Button>
                    </Tooltip>
                </div>
                <div style={{ width: buttonWidth, float: "inline-start" }}>
                    <Tooltip placement="leftTop" title={customTitle}>
                        <Button>Left Start</Button>
                    </Tooltip>
                    <Tooltip placement="left" title={customTitle}>
                        <Button>Left</Button>
                    </Tooltip>
                    <Tooltip placement="leftBottom" title={customTitle}>
                        <Button>Left End</Button>
                    </Tooltip>
                </div>
                <div
                    style={{
                        width: buttonWidth,
                        marginInlineStart: buttonWidth * 4,
                    }}
                >
                    <Tooltip placement="rightTop" title={customTitle}>
                        <Button>Right Start</Button>
                    </Tooltip>
                    <Tooltip placement="right" title={customTitle}>
                        <Button>Right</Button>
                    </Tooltip>
                    <Tooltip placement="rightBottom" title={customTitle}>
                        <Button>Right End</Button>
                    </Tooltip>
                </div>
                <div
                    style={{
                        marginInlineStart: buttonWidth,
                        clear: "both",
                        whiteSpace: "nowrap",
                    }}
                >
                    <Tooltip placement="bottomLeft" title={customTitle}>
                        <Button>Bottom Start</Button>
                    </Tooltip>
                    <Tooltip placement="bottom" title={customTitle}>
                        <Button>Bottom</Button>
                    </Tooltip>
                    <Tooltip placement="bottomRight" title={customTitle}>
                        <Button>Bottom End</Button>
                    </Tooltip>
                </div>
            </div>
        </ThemeProvider>
    ),
};

export const WithSupportText: Story = {
    render: () => (
        <ThemeProvider>
            <div style={{ position: "absolute", top: "150px", left: "300px" }}>
                <div
                    style={{
                        marginInlineStart: buttonWidth,
                        whiteSpace: "nowrap",
                    }}
                >
                    <Tooltip
                        placement="topLeft"
                        title={customTitle}
                        supportText={customSupportText}
                    >
                        <Button>Top Start</Button>
                    </Tooltip>
                    <Tooltip
                        placement="top"
                        title={customTitle}
                        supportText={customSupportText}
                    >
                        <Button>Top</Button>
                    </Tooltip>
                    <Tooltip
                        placement="topRight"
                        title={customTitle}
                        supportText={customSupportText}
                    >
                        <Button>Top End</Button>
                    </Tooltip>
                </div>
                <div style={{ width: buttonWidth, float: "inline-start" }}>
                    <Tooltip
                        placement="leftTop"
                        title={customTitle}
                        supportText={customSupportText}
                    >
                        <Button>Left Start</Button>
                    </Tooltip>
                    <Tooltip
                        placement="left"
                        title={customTitle}
                        supportText={customSupportText}
                    >
                        <Button>Left</Button>
                    </Tooltip>
                    <Tooltip
                        placement="leftBottom"
                        title={customTitle}
                        supportText={customSupportText}
                    >
                        <Button>Left End</Button>
                    </Tooltip>
                </div>
                <div
                    style={{
                        width: buttonWidth,
                        marginInlineStart: buttonWidth * 4,
                    }}
                >
                    <Tooltip
                        placement="rightTop"
                        title={customTitle}
                        supportText={customSupportText}
                    >
                        <Button>Right Start</Button>
                    </Tooltip>
                    <Tooltip
                        placement="right"
                        title={customTitle}
                        supportText={customSupportText}
                    >
                        <Button>Right</Button>
                    </Tooltip>
                    <Tooltip
                        placement="rightBottom"
                        title={customTitle}
                        supportText={customSupportText}
                    >
                        <Button>Right End</Button>
                    </Tooltip>
                </div>
                <div
                    style={{
                        marginInlineStart: buttonWidth,
                        clear: "both",
                        whiteSpace: "nowrap",
                    }}
                >
                    <Tooltip
                        placement="bottomLeft"
                        title={customTitle}
                        supportText={customSupportText}
                    >
                        <Button>Bottom Start</Button>
                    </Tooltip>
                    <Tooltip
                        placement="bottom"
                        title={customTitle}
                        supportText={customSupportText}
                    >
                        <Button>Bottom</Button>
                    </Tooltip>
                    <Tooltip
                        placement="bottomRight"
                        title={customTitle}
                        supportText={customSupportText}
                    >
                        <Button>Bottom End</Button>
                    </Tooltip>
                </div>
            </div>
        </ThemeProvider>
    ),
};

export const WithLightTheme: Story = {
    render: () => (
        <ThemeProvider>
            <div style={{ position: "absolute", top: "150px", left: "300px" }}>
                <div
                    style={{
                        marginInlineStart: buttonWidth,
                        whiteSpace: "nowrap",
                    }}
                >
                    <Tooltip
                        placement="topLeft"
                        title={customTitle}
                        supportText={customSupportText}
                        theme="light"
                    >
                        <Button>Top Start</Button>
                    </Tooltip>
                    <Tooltip
                        placement="top"
                        title={customTitle}
                        supportText={customSupportText}
                        theme="light"
                    >
                        <Button>Top</Button>
                    </Tooltip>
                    <Tooltip
                        placement="topRight"
                        title={customTitle}
                        supportText={customSupportText}
                        theme="light"
                    >
                        <Button>Top End</Button>
                    </Tooltip>
                </div>
                <div style={{ width: buttonWidth, float: "inline-start" }}>
                    <Tooltip
                        placement="leftTop"
                        title={customTitle}
                        supportText={customSupportText}
                        theme="light"
                    >
                        <Button>Left Start</Button>
                    </Tooltip>
                    <Tooltip
                        placement="left"
                        title={customTitle}
                        supportText={customSupportText}
                        theme="light"
                    >
                        <Button>Left</Button>
                    </Tooltip>
                    <Tooltip
                        placement="leftBottom"
                        title={customTitle}
                        supportText={customSupportText}
                        theme="light"
                    >
                        <Button>Left End</Button>
                    </Tooltip>
                </div>
                <div
                    style={{
                        width: buttonWidth,
                        marginInlineStart: buttonWidth * 4,
                    }}
                >
                    <Tooltip
                        placement="rightTop"
                        title={customTitle}
                        supportText={customSupportText}
                        theme="light"
                    >
                        <Button>Right Start</Button>
                    </Tooltip>
                    <Tooltip
                        placement="right"
                        title={customTitle}
                        supportText={customSupportText}
                        theme="light"
                    >
                        <Button>Right</Button>
                    </Tooltip>
                    <Tooltip
                        placement="rightBottom"
                        title={customTitle}
                        supportText={customSupportText}
                        theme="light"
                    >
                        <Button>Right End</Button>
                    </Tooltip>
                </div>
                <div
                    style={{
                        marginInlineStart: buttonWidth,
                        clear: "both",
                        whiteSpace: "nowrap",
                    }}
                >
                    <Tooltip
                        placement="bottomLeft"
                        title={customTitle}
                        supportText={customSupportText}
                        theme="light"
                    >
                        <Button>Bottom Start</Button>
                    </Tooltip>
                    <Tooltip
                        placement="bottom"
                        title={customTitle}
                        supportText={customSupportText}
                        theme="light"
                    >
                        <Button>Bottom</Button>
                    </Tooltip>
                    <Tooltip
                        placement="bottomRight"
                        title={customTitle}
                        supportText={customSupportText}
                        theme="light"
                    >
                        <Button>Bottom End</Button>
                    </Tooltip>
                </div>
            </div>
        </ThemeProvider>
    ),
};
