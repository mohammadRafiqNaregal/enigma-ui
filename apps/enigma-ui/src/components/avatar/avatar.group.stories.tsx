import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Col } from "antd";
import { ThemeProvider } from "@providers/themeProvider";
import { AvatarGroup } from "./avatar.group";

const meta: Meta<typeof AvatarGroup> = {
    title: "Components/Avatar/Groups",
    component: AvatarGroup,
};

const dummyProfilePictures = [
    {
        id: "1",
        imageUrl:
            "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    },
    {
        id: "2",
        imageUrl:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3v137qLuURE1ci8muGc-S9oUCBUDb5lSZycWWq6AgiMt445AF6KQwaD1RwS0FKCaf3RE&usqp=CAU",
    },
    {
        id: "3",
        imageUrl:
            "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&q=80&w=1000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D",
    },
];

export default meta;
type Story = StoryObj<typeof AvatarGroup>;

export const PlayGround: Story = {
    render: (args) => (
        <ThemeProvider>
            <AvatarGroup {...args} profilePictures={dummyProfilePictures} />
        </ThemeProvider>
    ),
};

export const Default: Story = {
    render: () => (
        <ThemeProvider>
            <Col span={6}>
                <AvatarGroup
                    size="small"
                    profilePictures={dummyProfilePictures}
                />
            </Col>
            <Col span={6}>
                <AvatarGroup
                    size="medium"
                    profilePictures={dummyProfilePictures}
                />
            </Col>
            <Col span={6}>
                <AvatarGroup
                    size="large"
                    profilePictures={dummyProfilePictures}
                />
            </Col>
        </ThemeProvider>
    ),
};
