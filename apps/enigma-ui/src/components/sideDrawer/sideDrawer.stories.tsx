import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "antd";
// Component
import { Select } from "@components/select";
import { SideDrawer } from "./sideDrawer";
import { SideDrawerSize } from "./sideDrawer.types";

const meta: Meta<typeof SideDrawer> = {
    title: "Components/SideDrawer",
    component: SideDrawer,
};

export default meta;
type Story = StoryObj<typeof SideDrawer>;

// Basic Drawer Example
export const BasicDrawer: Story = {
    render: () => {
        const [visible, setVisible] = useState(false);

        const showDrawer = () => {
            setVisible(true);
        };

        const onClose = () => {
            setVisible(false);
        };

        return (
            <>
                <Button type="primary" onClick={showDrawer}>
                    Open Side Drawer
                </Button>
                <SideDrawer
                    open={visible}
                    title="Title goes here"
                    onClose={onClose}
                >
                    Your content goes here
                </SideDrawer>
            </>
        );
    },
};
export const WithHeadingAndFooterButtons: Story = {
    render: () => {
        const [visible, setVisible] = useState(false);
        const [size, setSize] = useState<SideDrawerSize>("medium");

        const showDrawer = () => {
            setVisible(true);
        };

        const onClose = () => {
            setVisible(false);
        };

        return (
            <>
                <div style={{ display: "flex", gap: 16 }}>
                    <Button type="primary" onClick={showDrawer}>
                        Open Side Drawer
                    </Button>
                    <Select
                        defaultValue="medium"
                        style={{ width: 120 }}
                        onChange={(size) => setSize(size as SideDrawerSize)}
                        options={[
                            { value: "small", label: "small" },
                            { value: "medium", label: "medium" },
                            { value: "large", label: "large" },
                        ]}
                    />
                </div>
                <SideDrawer
                    open={visible}
                    onClose={onClose}
                    size={size}
                    title={
                        <>
                            <h2
                                style={{
                                    margin: 0,
                                    marginBottom: 8,
                                    lineHeight: "37.2px",
                                }}
                            >
                                Title will come here
                            </h2>
                            <p
                                style={{
                                    fontWeight: 400,
                                    color: "#616161",
                                    margin: 0,
                                }}
                            >
                                Sub Title will come here. It can be in one line
                                or two lines.
                            </p>
                        </>
                    }
                    footer={
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                            }}
                        >
                            <Button
                                type="default"
                                onClick={() => alert("Cancel clicked")}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="primary"
                                onClick={() => alert("Confirm clicked")}
                            >
                                Confirm
                            </Button>
                        </div>
                    }
                />
            </>
        );
    },
};
