import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Space } from "antd";
import { ChevronRightOutlined } from "@phonepe/enigma-ui-icons";
import styled from "@emotion/styled";
import { ThemeProvider } from "@providers/themeProvider";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { Button } from "@components/button";
import { Alert } from "./alert";
import { colorMappings } from "./alert.styles";

const meta: Meta<typeof Alert> = {
    title: "Alert",
    component: Alert,
};

export default meta;
type Story = StoryObj<typeof Alert>;

const DEFAULT_DESCRIPTION =
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam.";

const DEFAULT_MESSAGE = "We’ve just released a new feature";

const StyledSpace = styled(Space)`
    position: relative;
    left: -17px;
`;

const DefaultAction = ({ textColor = "#3D3D3D", onClick = () => {} }) => {
    const token = useEnigmaToken();
    return (
        <StyledSpace>
            <Button
                size="medium"
                type="tertiary"
                style={{ color: token.Alert?.[textColor], fontWeight: "500" }}
                onClick={onClick}
            >
                Learn More
            </Button>
            <Button
                size="medium"
                type="tertiary"
                icon={<ChevronRightOutlined size="small" />}
                iconPosition="end"
                style={{ color: token.Alert?.[textColor], fontWeight: "500" }}
                onClick={onClick}
            >
                View Changes
            </Button>
        </StyledSpace>
    );
};

DefaultAction.propTypes = {
    textColor: "#3D3D3D",
    onClick: () => {},
};

export const PlayGround: Story = {
    args: {
        type: "success",
        message: DEFAULT_MESSAGE,
        description: DEFAULT_DESCRIPTION,
    },
    render: (args) => {
        return (
            <ThemeProvider>
                <Alert
                    action={
                        <DefaultAction
                            textColor={
                                colorMappings[args.type || "success"].textColor
                            }
                        />
                    }
                    {...args}
                ></Alert>
            </ThemeProvider>
        );
    },
};

export const Custom: Story = {
    render: () => {
        return (
            <ThemeProvider>
                <Space direction="vertical" style={{ width: "100%" }}>
                    <Alert
                        message={DEFAULT_MESSAGE}
                        description={DEFAULT_DESCRIPTION}
                        type="success"
                        action={
                            <DefaultAction
                                textColor={colorMappings.success.textColor}
                            />
                        }
                    />
                    <Alert
                        message={DEFAULT_MESSAGE}
                        description={DEFAULT_DESCRIPTION}
                        type="info"
                        action={
                            <DefaultAction
                                textColor={colorMappings.info.textColor}
                            />
                        }
                    />
                    <Alert
                        message={DEFAULT_MESSAGE}
                        description={DEFAULT_DESCRIPTION}
                        type="warning"
                        action={
                            <DefaultAction
                                textColor={colorMappings.warning.textColor}
                            />
                        }
                    />

                    <Alert
                        message={DEFAULT_MESSAGE}
                        description={DEFAULT_DESCRIPTION}
                        type="error"
                        action={
                            <DefaultAction
                                textColor={colorMappings.error.textColor}
                            />
                        }
                    />
                </Space>
            </ThemeProvider>
        );
    },
};

const PrimaryAction = () => {
    return (
        <Space>
            <Button size="medium" type="primary" data-testid="primary-button">
                Learn More
            </Button>
            <Button
                size="medium"
                type="secondary"
                icon={<ChevronRightOutlined size="small" />}
                iconPosition="end"
                data-testid="primary-button"
            >
                View Changes
            </Button>
        </Space>
    );
};

export const ActionVariant: Story = {
    render: () => {
        return (
            <ThemeProvider>
                <Space direction="vertical" style={{ width: "100%" }}>
                    <Alert
                        message={DEFAULT_MESSAGE}
                        description={DEFAULT_DESCRIPTION}
                        type="info"
                        action={<PrimaryAction />}
                        actionPlacement="right"
                    />
                    <Alert
                        message={DEFAULT_MESSAGE}
                        description={DEFAULT_DESCRIPTION}
                        type="success"
                        action={<PrimaryAction />}
                    />

                    <Alert
                        message={DEFAULT_MESSAGE}
                        description={DEFAULT_DESCRIPTION}
                        type="warning"
                        action={<PrimaryAction />}
                    />

                    <Alert
                        message={DEFAULT_MESSAGE}
                        description={DEFAULT_DESCRIPTION}
                        type="error"
                        action={<PrimaryAction />}
                    />
                </Space>
            </ThemeProvider>
        );
    },
};
