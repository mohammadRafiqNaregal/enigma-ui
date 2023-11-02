import "@testing-library/jest-dom";
import React from "react";
import { render, screen } from "@testing-library/react";
import { Avatar } from "../avatar";
import { AvatarGroup } from "../avatar.group";

Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: jest.fn().mockImplementation((query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
    })),
});

const TEST_ID = "avatar";
const CUSTOM_PLACEHOLDER = "OR";
const SMALL_AVATAR_CLASSNAME = "ant-avatar-sm";
const LARGE_AVATAR_CLASSNAME = "ant-avatar-lg";

describe("Avatar Tests", () => {
    it("renders small avatar", () => {
        const { container } = render(
            <Avatar size="small" data-testid={TEST_ID} />
        );
        const avatarElement = screen.getByTestId(TEST_ID);
        expect(avatarElement).toBeInTheDocument();
        const avatarClass = container.getElementsByClassName(
            SMALL_AVATAR_CLASSNAME
        );
        expect(avatarClass.length).toBe(1);
    });

    it("Renders default avatar", () => {
        render(<Avatar size="default" data-testid={TEST_ID} />);
        const avatarElement = screen.getByTestId(TEST_ID);
        expect(avatarElement).toBeInTheDocument();
    });

    it("Renders large avatar", () => {
        const { container } = render(
            <Avatar size="large" data-testid={TEST_ID} />
        );
        const avatarElement = screen.getByTestId(TEST_ID);
        expect(avatarElement).toBeInTheDocument();
        const avatarClass = container.getElementsByClassName(
            LARGE_AVATAR_CLASSNAME
        );
        expect(avatarClass.length).toBe(1);
    });
});

describe("Avatar Tests", () => {
    it("renders small avatar with placeholder text", () => {
        const { container } = render(
            <Avatar
                size="small"
                data-testid={TEST_ID}
                placeholder={CUSTOM_PLACEHOLDER}
            />
        );
        const avatarElement = screen.getByTestId(TEST_ID);
        expect(avatarElement).toBeInTheDocument();
        const avatarPlaceholderElement = screen.getByText(CUSTOM_PLACEHOLDER);
        expect(avatarPlaceholderElement).toBeInTheDocument();
        const avatarClass = container.getElementsByClassName(
            SMALL_AVATAR_CLASSNAME
        );
        expect(avatarClass.length).toBe(1);
    });

    it("Renders default avatar with placeholder as text", () => {
        render(
            <Avatar
                size="default"
                data-testid={TEST_ID}
                placeholder={CUSTOM_PLACEHOLDER}
            />
        );
        const avatarElement = screen.getByTestId(TEST_ID);
        expect(avatarElement).toBeInTheDocument();
        const avatarPlaceholderElement = screen.getByText(CUSTOM_PLACEHOLDER);
        expect(avatarPlaceholderElement).toBeInTheDocument();
    });

    it("Renders large avatar with placeholder text", () => {
        const { container } = render(
            <Avatar
                size="large"
                data-testid={TEST_ID}
                placeholder={CUSTOM_PLACEHOLDER}
            />
        );
        const avatarElement = screen.getByTestId(TEST_ID);
        expect(avatarElement).toBeInTheDocument();
        const avatarPlaceholderElement = screen.getByText(CUSTOM_PLACEHOLDER);
        expect(avatarPlaceholderElement).toBeInTheDocument();
        const avatarClass = container.getElementsByClassName(
            LARGE_AVATAR_CLASSNAME
        );
        expect(avatarClass.length).toBe(1);
    });
});

describe("Avatar with badge Tests", () => {
    it("renders avatar with onlineIndicator badge", () => {
        const { container } = render(
            <Avatar size="default" statusIcon="online" data-testid={TEST_ID} />
        );
        const avatarElement = screen.getByTestId(TEST_ID);
        expect(avatarElement).toBeInTheDocument();
        const avatarClass = container.getElementsByClassName("online");
        expect(avatarClass.length).toBe(1);
    });

    it("render avatar with verified badge", () => {
        const { container } = render(
            <Avatar
                size="default"
                data-testid={TEST_ID}
                statusIcon="verified"
            />
        );
        const avatarElement = screen.getByTestId(TEST_ID);
        expect(avatarElement).toBeInTheDocument();
        const avatarClass = container.getElementsByClassName("verified");
        expect(avatarClass.length).toBe(1);
    });
});

describe("Avatar Group Tests", () => {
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
    it("render Avatar Group", () => {
        const { container } = render(
            <AvatarGroup
                size="default"
                profilePictures={dummyProfilePictures}
            />
        );
        const avatarElement = screen.getByText("+5");
        expect(avatarElement).toBeInTheDocument();
        const avatarClass = container.getElementsByClassName("ant-avatar");
        expect(avatarClass.length).toBe(dummyProfilePictures.length + 1);
    });
    it("render Avatar Group with small avatars", () => {
        const { container } = render(
            <AvatarGroup size="small" profilePictures={dummyProfilePictures} />
        );
        const avatarElement = screen.getByText("+5");
        expect(avatarElement).toBeInTheDocument();
        const avatarClass = container.getElementsByClassName(
            SMALL_AVATAR_CLASSNAME
        );
        expect(avatarClass.length).toBe(dummyProfilePictures.length + 1);
    });
    it("render Avatar Group with large avatars", () => {
        const { container } = render(
            <AvatarGroup size="large" profilePictures={dummyProfilePictures} />
        );
        const avatarElement = screen.getByText("+5");
        expect(avatarElement).toBeInTheDocument();
        const avatarClass = container.getElementsByClassName(
            LARGE_AVATAR_CLASSNAME
        );
        expect(avatarClass.length).toBe(dummyProfilePictures.length + 1);
    });
});
