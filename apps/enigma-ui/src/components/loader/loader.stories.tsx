import React from "react";
import styled from "@emotion/styled";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Alert } from "antd";
import { ThemeProvider } from "@providers/themeProvider";
import { Loader } from "../loader";

const meta: Meta<typeof Loader> = {
    title: "Components/Loader",
    component: Loader,
};

export default meta;
type Story = StoryObj<typeof Loader>;

export const PlayGround: Story = {
    render: (args) => (
        <ThemeProvider>
            <Loader {...args}>
                <Alert
                    message="Alert message title"
                    data-testid="alert-default"
                    description="Further details about the context of this alert."
                    type="info"
                />
            </Loader>
        </ThemeProvider>
    ),
};

export const Default: Story = {
    render: () => (
        <ThemeProvider>
            <Loader size="small" />
            <Loader size="medium" />
            <Loader size="large" />
        </ThemeProvider>
    ),
};

const StyledComponent = styled.div`
    color: #344054 !important;
`;

export const LoaderText: Story = {
    render: () => (
        <ThemeProvider>
            <Loader
                size="small"
                tip={<StyledComponent>Loading...</StyledComponent>}
            />
        </ThemeProvider>
    ),
};
