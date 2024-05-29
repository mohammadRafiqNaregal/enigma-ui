import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Breadcrumb } from "../breadcrumb";

describe("render breadcrumb", () => {
    const items = [
        {
            title: "settings",
            href: "/settings/",
        },
        {
            title: "privacy",
            href: "/settings/privacy/",
        },
    ];
    test("renders", () => {
        render(<Breadcrumb items={items} />);
        const settings = screen.getByText("settings");
        const privacy = screen.getByText("privacy");
        expect(settings).toBeInTheDocument();
        expect(privacy).toBeInTheDocument();
    });
});

describe("breadcrumb items onclick", () => {
    test("onClick of item should be called", async () => {
        const settingsOnClick = jest.fn();
        const privacyOnClick = jest.fn();
        const itemsWithOnclick = [
            {
                title: "settings",
                href: "/settings/",
                onClick: settingsOnClick,
            },
            {
                title: "privacy",
                href: "/settings/privacy/",
                onClick: privacyOnClick,
            },
        ];
        render(<Breadcrumb items={itemsWithOnclick} />);
        const settingsBreadcrumbElement = screen.getByText("settings");
        const privacyBreadcrumbElement = screen.getByText("privacy");
        fireEvent.click(settingsBreadcrumbElement);
        fireEvent.click(privacyBreadcrumbElement);
        expect(settingsOnClick).toHaveBeenCalledTimes(1);
        expect(privacyOnClick).toHaveBeenCalledTimes(1);
    });
});
