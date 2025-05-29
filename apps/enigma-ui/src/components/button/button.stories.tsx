import React, { useState } from "react";
import {
    AccessTimeFilled,
    ChevronRightOutlined,
    StarFilled,
} from "@phonepe/enigma-ui-icons";
import type { Meta, StoryObj } from "@storybook/react";
import { Flex, Space } from "antd";
import { ThemeProvider } from "@providers/themeProvider";
import { Size } from "../../types/sizing";
import { IconPosition } from "./button.types";
import { Button } from "./button";

const meta: Meta<typeof Button> = {
    title: "Components/Button",
    component: Button,
};

export default meta;
type Story = StoryObj<typeof Button>;

export const PlayGround: Story = {
    argTypes: {
        disabled: {
            control: {
                type: "boolean",
            },
        },
        iconPosition: [IconPosition.start, IconPosition.end],
    },
    args: {
        size: "medium",
        type: "primary",
        disabled: false,
    },
    render: (args) => (
        <ThemeProvider>
            <Button {...args}>Button</Button>
        </ThemeProvider>
    ),
};

const ButtonLarge = () => {
    const [loader, setLoading] = useState({
        primaryDefault: false,
        primaryIcon: false,
        secondaryDefault: false,
        secondaryIcon: false,
        tonalDefault: false,
        tonalIcon: false,
    });

    const showLoading = (type) => {
        setLoading((prevState) => ({
            ...prevState,
            [type]: true,
        }));
    };

    return (
        <Flex vertical gap="10px">
            <Flex gap="90px">
                <div
                    style={{
                        color: "#667085",
                        marginBottom: "10px",
                        marginLeft: "240px",
                    }}
                >
                    PRIMARY
                </div>
                <div
                    style={{
                        color: "#667085",
                        marginBottom: "10px",
                    }}
                >
                    SECONDARY
                </div>
                <div
                    style={{
                        color: "#667085",
                        marginBottom: "10px",
                    }}
                >
                    TONAL
                </div>
                <div
                    style={{
                        color: "#667085",
                        marginBottom: "10px",
                        marginLeft: "30px",
                    }}
                >
                    TERTIARY
                </div>
                <div
                    style={{
                        color: "#667085",
                        marginBottom: "10px",
                    }}
                >
                    HYPERLINK
                </div>
            </Flex>
            <Flex gap="70px">
                <div
                    style={{
                        color: "#667085",
                        margin: "8px 0px",
                        width: "170px",
                    }}
                >
                    DEFAULT
                </div>
                <Button size={Size.large} type="primary">
                    Text Here
                </Button>
                <Button size={Size.large} type="secondary">
                    Text Here
                </Button>
                <Button size={Size.large} type="tonal">
                    Text Here
                </Button>
                <Button size={Size.large} type="tertiary">
                    Text Here
                </Button>
                <Button size={Size.large} type="hyperlink">
                    Text Here
                </Button>
            </Flex>
            <Flex gap="90px">
                <div
                    style={{
                        color: "#667085",
                        margin: "8px 0px",
                        width: "170px",
                    }}
                >
                    WITH LEADING ICON
                </div>
                <Button
                    size={Size.large}
                    type={"primary"}
                    icon={<StarFilled size="medium" />}
                    style={{ marginLeft: "-20px" }}
                >
                    Text Here
                </Button>
                <Button
                    size={Size.large}
                    type="secondary"
                    icon={<StarFilled size="medium" />}
                    style={{ marginLeft: "-40px" }}
                >
                    Text Here
                </Button>
                <Button
                    size={Size.large}
                    type="tonal"
                    icon={<StarFilled size="medium" />}
                    style={{ marginLeft: "-50px" }}
                >
                    Text Here
                </Button>
                <Button
                    size={Size.large}
                    type="tertiary"
                    icon={<StarFilled size="medium" />}
                    style={{ marginLeft: "-40px" }}
                >
                    Text Here
                </Button>
                <Button
                    size={Size.large}
                    type="hyperlink"
                    icon={<StarFilled size="medium" />}
                    style={{ marginLeft: "-55px" }}
                >
                    Text Here
                </Button>
            </Flex>
            <Flex gap="90px">
                <div
                    style={{
                        color: "#667085",
                        margin: "8px 0px",
                        width: "170px",
                    }}
                >
                    WITH TRAILING ICON
                </div>
                <Button
                    size={Size.large}
                    type={"primary"}
                    icon={<ChevronRightOutlined size="medium" />}
                    iconPosition="end"
                    style={{ marginLeft: "-20px" }}
                >
                    Text Here
                </Button>
                <Button
                    size={Size.large}
                    type="secondary"
                    icon={<ChevronRightOutlined size="medium" />}
                    iconPosition="end"
                    style={{ marginLeft: "-40px" }}
                >
                    Text Here
                </Button>
                <Button
                    size={Size.large}
                    type="tonal"
                    icon={<ChevronRightOutlined size="medium" />}
                    iconPosition="end"
                    style={{ marginLeft: "-50px" }}
                >
                    Text Here
                </Button>
                <Button
                    size={Size.large}
                    type="tertiary"
                    icon={<ChevronRightOutlined size="medium" />}
                    iconPosition="end"
                    style={{ marginLeft: "-40px" }}
                >
                    Text Here
                </Button>
                <Button
                    size={Size.large}
                    type="hyperlink"
                    icon={<ChevronRightOutlined size="medium" />}
                    iconPosition="end"
                    style={{ marginLeft: "-50px" }}
                >
                    Text Here
                </Button>
            </Flex>
            <Flex gap="70px">
                <div
                    style={{
                        color: "#667085",
                        margin: "8px 0px",
                        width: "170px",
                    }}
                >
                    DISABLED
                </div>
                <Button size={Size.large} disabled type={"primary"}>
                    Text Here
                </Button>
                <Button size={Size.large} disabled type="secondary">
                    Text Here
                </Button>
                <Button size={Size.large} disabled type="tonal">
                    Text Here
                </Button>
                <Button size={Size.large} disabled type="tertiary">
                    Text Here
                </Button>
                <Button size={Size.large} disabled type="hyperlink">
                    Text Here
                </Button>
            </Flex>
            <Flex gap="70px">
                <div
                    style={{
                        color: "#667085",
                        margin: "8px 0px",
                        width: "170px",
                    }}
                >
                    DEFAULT TEXT LOADER
                </div>
                <Button
                    size={Size.large}
                    type={"primary"}
                    onClick={() => showLoading("primaryDefault")}
                    loading={loader.primaryDefault}
                >
                    Text Here
                </Button>
                <Button
                    size={Size.large}
                    type="secondary"
                    onClick={() => showLoading("primaryIcon")}
                    loading={loader.primaryIcon}
                >
                    Text Here
                </Button>
                <Button
                    size={Size.large}
                    type="tonal"
                    onClick={() => showLoading("tonalDefault")}
                    loading={loader.tonalDefault}
                >
                    Text Here
                </Button>
            </Flex>
            <Flex gap="70px">
                <div
                    style={{
                        color: "#667085",
                        margin: "8px 0px",
                        width: "170px",
                    }}
                >
                    LOADER ICON ONLY
                </div>
                <Button
                    size={Size.large}
                    onClick={() => showLoading("secondaryDefault")}
                    type={"primary"}
                    icon={<StarFilled size="medium" />}
                    iconPosition="end"
                    loading={loader.secondaryDefault}
                ></Button>
                <Button
                    size={Size.large}
                    style={{ marginLeft: "70px" }}
                    onClick={() => showLoading("secondaryIcon")}
                    type="secondary"
                    icon={<StarFilled size="medium" />}
                    iconPosition="end"
                    loading={loader.secondaryIcon}
                ></Button>
                <Button
                    size={Size.large}
                    style={{ marginLeft: "70px" }}
                    onClick={() => showLoading("tonalIcon")}
                    type="tonal"
                    icon={<StarFilled size="medium" />}
                    iconPosition="end"
                    loading={loader.tonalIcon}
                ></Button>
            </Flex>
        </Flex>
    );
};

const ButtonMedium = () => {
    const [loader, setLoader] = useState({
        primaryDefault: false,
        primaryIcon: false,
        secondaryDefault: false,
        secondaryIcon: false,
        tonalDefault: false,
        tonalIcon: false,
    });

    const showLoading = (type) => {
        setLoader((prevState) => ({
            ...prevState,
            [type]: true,
        }));
    };

    return (
        <Flex vertical gap="10px">
            <Flex gap="90px">
                <div
                    style={{
                        color: "#667085",
                        marginBottom: "10px",
                        marginLeft: "240px",
                    }}
                >
                    PRIMARY
                </div>
                <div
                    style={{
                        color: "#667085",
                        marginBottom: "10px",
                    }}
                >
                    SECONDARY
                </div>
                <div
                    style={{
                        color: "#667085",
                        marginBottom: "10px",
                    }}
                >
                    TONAL
                </div>
                <div
                    style={{
                        color: "#667085",
                        marginBottom: "10px",
                    }}
                >
                    TERTIARY
                </div>
                <div
                    style={{
                        color: "#667085",
                        marginBottom: "10px",
                    }}
                >
                    HYPERLINK
                </div>
            </Flex>
            <Flex gap="70px">
                <div
                    style={{
                        color: "#667085",
                        margin: "8px 0px",
                        width: "170px",
                    }}
                >
                    DEFAULT
                </div>
                <Button type="primary">Text Here</Button>
                <Button type="secondary">Text Here</Button>
                <Button type="tonal">Text Here</Button>
                <Button type="tertiary">Text Here</Button>
                <Button type="hyperlink">Text Here</Button>
            </Flex>
            <Flex gap="60px">
                <div
                    style={{
                        color: "#667085",
                        margin: "8px 0px",
                        width: "170px",
                    }}
                >
                    WITH LEADING ICON
                </div>
                <Button
                    type={"primary"}
                    icon={<AccessTimeFilled size="medium" />}
                    style={{ marginLeft: "10px" }}
                >
                    Text Here
                </Button>
                <Button
                    type="secondary"
                    style={{ marginLeft: "-5px" }}
                    icon={<StarFilled size="small" />}
                >
                    Text Here
                </Button>
                <Button
                    type="tonal"
                    style={{ marginLeft: "-5px" }}
                    icon={<StarFilled size="small" />}
                >
                    Text Here
                </Button>
                <Button type="tertiary" icon={<StarFilled size="small" />}>
                    Text Here
                </Button>
                <Button type="hyperlink" icon={<StarFilled size="small" />}>
                    Text Here
                </Button>
            </Flex>
            <Flex gap="60px">
                <div
                    style={{
                        color: "#667085",
                        margin: "8px 0px",
                        width: "170px",
                    }}
                >
                    WITH TRAILING ICON
                </div>
                <Button
                    type={"primary"}
                    icon={<ChevronRightOutlined size="small" />}
                    iconPosition="end"
                    style={{ marginLeft: "10px" }}
                >
                    Text Here
                </Button>
                <Button
                    type="secondary"
                    icon={<ChevronRightOutlined size="small" />}
                    iconPosition="end"
                    style={{ marginLeft: "-5px" }}
                >
                    Text Here
                </Button>
                <Button
                    type="tonal"
                    icon={<ChevronRightOutlined size="small" />}
                    iconPosition="end"
                    style={{ marginLeft: "-5px" }}
                >
                    Text Here
                </Button>
                <Button
                    type="tertiary"
                    icon={<ChevronRightOutlined size="small" />}
                    iconPosition="end"
                >
                    Text Here
                </Button>
                <Button
                    type="hyperlink"
                    icon={<ChevronRightOutlined size="small" />}
                    iconPosition="end"
                >
                    Text Here
                </Button>
            </Flex>
            <Flex gap="70px">
                <div
                    style={{
                        color: "#667085",
                        margin: "8px 0px",
                        width: "170px",
                    }}
                >
                    DISABLED
                </div>
                <Button disabled type="primary">
                    Text Here
                </Button>
                <Button disabled type="secondary">
                    Text Here
                </Button>
                <Button disabled type="tonal">
                    Text Here
                </Button>
                <Button disabled type="tertiary">
                    Text Here
                </Button>
                <Button disabled type="hyperlink">
                    Text Here
                </Button>
            </Flex>
            <Flex gap="70px">
                <div
                    style={{
                        color: "#667085",
                        margin: "8px 0px",
                        width: "170px",
                    }}
                >
                    DEFAULT TEXT LOADER
                </div>
                <Button
                    type={"primary"}
                    onClick={() => showLoading("primaryDefault")}
                    loading={loader.primaryDefault}
                >
                    Text Here
                </Button>
                <Button
                    type="secondary"
                    onClick={() => showLoading("primaryIcon")}
                    loading={loader.primaryIcon}
                >
                    Text Here
                </Button>
                <Button
                    type="tonal"
                    onClick={() => showLoading("tonalDefault")}
                    loading={loader.tonalDefault}
                >
                    Text Here
                </Button>
            </Flex>
            <Flex gap="70px">
                <div
                    style={{
                        color: "#667085",
                        margin: "8px 0px",
                        width: "170px",
                    }}
                >
                    LOADER ICON ONLY
                </div>
                <Button
                    onClick={() => showLoading("secondaryDefault")}
                    type={"primary"}
                    icon={<StarFilled size="small" />}
                    iconPosition="end"
                    loading={loader.secondaryDefault}
                ></Button>
                <Button
                    style={{ marginLeft: "70px" }}
                    onClick={() => showLoading("secondaryIcon")}
                    type="secondary"
                    icon={<StarFilled size="small" />}
                    iconPosition="end"
                    loading={loader.secondaryIcon}
                ></Button>
                <Button
                    style={{ marginLeft: "70px" }}
                    onClick={() => showLoading("tonalIcon")}
                    type="tonal"
                    icon={<StarFilled size="small" />}
                    iconPosition="end"
                    loading={loader.tonalIcon}
                ></Button>
            </Flex>
        </Flex>
    );
};

export const Variants: Story = {
    render: () => (
        <ThemeProvider>
            <Flex vertical gap="40px">
                <Space direction="vertical">
                    <Flex gap="30px">
                        <div
                            style={{
                                color: "#667085",
                                padding: "20px 40px",
                                writingMode: "vertical-lr",
                                border: "1px solid #F2F4F7",
                                background: "#F2F4F7",
                                borderRadius: "10px",
                                transform: "rotate(180deg)",
                                display: "flex",
                                justifyContent: "center",
                            }}
                        >
                            MEDIUM
                        </div>
                        <ButtonMedium />
                    </Flex>
                </Space>

                <Space direction="vertical">
                    <Flex gap="30px">
                        <div
                            style={{
                                color: "#667085",
                                padding: "20px 40px",
                                writingMode: "vertical-lr",
                                border: "1px solid #F2F4F7",
                                background: "#F2F4F7",
                                borderRadius: "10px",
                                transform: "rotate(180deg)",
                                display: "flex",
                                justifyContent: "center",
                            }}
                        >
                            LARGE
                        </div>
                        <ButtonLarge />
                    </Flex>
                </Space>
            </Flex>
        </ThemeProvider>
    ),
};
