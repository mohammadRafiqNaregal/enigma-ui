import React from "react";
import styled from "@emotion/styled";
import type { Meta, StoryObj } from "@storybook/react";
import { Space, Row, theme } from "antd";
import { Text } from "@components/typography";
import { Avatar } from "./avatar";
import { ThemeProvider } from "../../providers/themeProvider";

const meta: Meta<typeof Avatar> = {
    title: "Avatar",
    component: Avatar,
};

const dummyProfilePicture =
    "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";

const dummyUser = { username: "Olivia Rhye", email: "olivia@untitledui.com" };

const CustomRow = styled(Row)`
    height: 60px;
    width: 50%;
    display: flex;
    justify-content: space-around;
`;

const LabelDiv = styled.div<{ leftMargin }>`
    display: flex;
    flex-direction: column;
    margin-left: ${(props) => props.leftMargin}px;
`;

export default meta;
type Story = StoryObj<typeof Avatar>;

export const PlayGround: Story = {
    render: (args) => (
        <ThemeProvider>
            <Avatar {...args} />
        </ThemeProvider>
    ),
};

export const Default: Story = {
    render: () => (
        <ThemeProvider>
            <Row
                style={{
                    height: "60px",
                }}
            >
                <Space size={16} wrap>
                    <Avatar size="small" src={dummyProfilePicture}></Avatar>
                    <Avatar size="default" src={dummyProfilePicture}></Avatar>
                    <Avatar size="large" src={dummyProfilePicture}></Avatar>
                </Space>
            </Row>

            <Row
                style={{
                    height: "60px",
                }}
            >
                <Space size={16} wrap>
                    <Avatar size="small"></Avatar>
                    <Avatar size="default"></Avatar>
                    <Avatar size="large"></Avatar>
                </Space>
            </Row>

            <Row
                style={{
                    height: "60px",
                }}
            >
                <Space size={16} wrap>
                    <Avatar size="small" placeholder="OR"></Avatar>
                    <Avatar size="default" placeholder="OR"></Avatar>
                    <Avatar size="large" placeholder="OR"></Avatar>
                </Space>
            </Row>
        </ThemeProvider>
    ),
};

export const isOnline: Story = {
    render: () => (
        <ThemeProvider>
            <Row
                style={{
                    height: "60px",
                }}
            >
                <Space size={16} wrap>
                    <Avatar
                        size="small"
                        src={dummyProfilePicture}
                        statusIcon="online"
                    ></Avatar>
                    <Avatar
                        size="default"
                        src={dummyProfilePicture}
                        statusIcon="online"
                    ></Avatar>
                    <Avatar
                        size="large"
                        src={dummyProfilePicture}
                        statusIcon="online"
                    ></Avatar>
                </Space>
            </Row>

            <Row
                style={{
                    height: "60px",
                }}
            >
                <Space size={16} wrap>
                    <Avatar size="small" statusIcon="online"></Avatar>
                    <Avatar size="default" statusIcon="online"></Avatar>
                    <Avatar size="large" statusIcon="online"></Avatar>
                </Space>
            </Row>

            <Row
                style={{
                    height: "60px",
                }}
            >
                <Space size={16} wrap>
                    <Avatar
                        size="small"
                        placeholder="OR"
                        statusIcon="online"
                    ></Avatar>
                    <Avatar
                        size="default"
                        placeholder="OR"
                        statusIcon="online"
                    ></Avatar>
                    <Avatar
                        size="large"
                        placeholder="OR"
                        statusIcon="online"
                    ></Avatar>
                </Space>
            </Row>
        </ThemeProvider>
    ),
};

export const isVerified: Story = {
    render: () => (
        <ThemeProvider>
            <Row
                style={{
                    height: "60px",
                }}
            >
                <Space size={16} wrap>
                    <Avatar
                        size="small"
                        src={dummyProfilePicture}
                        statusIcon="verified"
                    ></Avatar>
                    <Avatar
                        size="default"
                        src={dummyProfilePicture}
                        statusIcon="verified"
                    ></Avatar>
                    <Avatar
                        size="large"
                        src={dummyProfilePicture}
                        statusIcon="verified"
                    ></Avatar>
                </Space>
            </Row>

            <Row
                style={{
                    height: "60px",
                }}
            >
                <Space size={16} wrap>
                    <Avatar size="small" statusIcon="verified"></Avatar>
                    <Avatar size="default" statusIcon="verified"></Avatar>
                    <Avatar size="large" statusIcon="verified"></Avatar>
                </Space>
            </Row>

            <Row
                style={{
                    height: "60px",
                }}
            >
                <Space size={16} wrap>
                    <Avatar
                        size="small"
                        placeholder="OR"
                        statusIcon="verified"
                    ></Avatar>
                    <Avatar
                        size="default"
                        placeholder="OR"
                        statusIcon="verified"
                    ></Avatar>
                    <Avatar
                        size="large"
                        placeholder="OR"
                        statusIcon="verified"
                    ></Avatar>
                </Space>
            </Row>
        </ThemeProvider>
    ),
};

const labelFontSizeMap = {
    large: "fontSizeLG",
    default: "fontSizeLG",
    small: "fontSizeSM",
};

const AvatarLabelGroupComponent = (size, userDetails, statusIndicator) => {
    const { token } = theme.useToken();

    return (
        <Space>
            <Avatar
                size={size}
                src={dummyProfilePicture}
                statusIcon={statusIndicator}
            ></Avatar>
            <LabelDiv leftMargin={token["marginXS"]}>
                <Text
                    strong
                    style={{ fontSize: token[labelFontSizeMap[size]] }}
                >
                    {userDetails.username}
                </Text>
                <Text
                    type="secondary"
                    style={{ fontSize: token[labelFontSizeMap[size]] }}
                >
                    {userDetails.email}
                </Text>
            </LabelDiv>
        </Space>
    );
};

export const withLabel: Story = {
    render: () => (
        <ThemeProvider>
            <CustomRow>
                {AvatarLabelGroupComponent("small", dummyUser, "none")}
                {AvatarLabelGroupComponent("default", dummyUser, "none")}
                {AvatarLabelGroupComponent("large", dummyUser, "none")}
            </CustomRow>
            <CustomRow>
                {AvatarLabelGroupComponent("small", dummyUser, "online")}
                {AvatarLabelGroupComponent("default", dummyUser, "online")}
                {AvatarLabelGroupComponent("large", dummyUser, "online")}
            </CustomRow>
            <CustomRow>
                {AvatarLabelGroupComponent("small", dummyUser, "verified")}
                {AvatarLabelGroupComponent("default", dummyUser, "verified")}
                {AvatarLabelGroupComponent("large", dummyUser, "verified")}
            </CustomRow>
        </ThemeProvider>
    ),
};
