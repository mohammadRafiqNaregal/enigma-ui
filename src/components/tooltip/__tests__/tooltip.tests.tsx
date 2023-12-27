import React from "react";
import { QuestionCircleOutlined } from "@ant-design/icons";
import {
    fireEvent,
    render,
    screen,
    waitFor,
    waitForElementToBeRemoved,
} from "@testing-library/react";
import { ThemeProvider } from "@providers/themeProvider";
import { Tooltip } from "../tooltip";

const customTitle = "Test Title";
const customSupportText = "Test Support Text";

test("renders Tooltip with Help Icon", async () => {
    render(
        <ThemeProvider>
            <Tooltip title={customTitle}>
                <QuestionCircleOutlined />
            </Tooltip>
        </ThemeProvider>
    );
    const helpIcon = screen.getByRole("img");
    expect(helpIcon).toBeInTheDocument();
    //before mouseEnter -> test that tooltip is not rendered
    const tooltipRenderTest = screen.queryByRole("tooltip");
    expect(tooltipRenderTest).not.toBeInTheDocument();
    //after mouseEnter-> test that tooltip is rendered
    fireEvent.mouseEnter(helpIcon);
    await waitFor(() => {
        const tooltipRender = screen.getByRole("tooltip");
        expect(tooltipRender).toBeInTheDocument();
    });
    //after mouseLeave-> test that tooltip is removed
    fireEvent.mouseOut(helpIcon);
    await waitForElementToBeRemoved(screen.getByRole("tooltip"));
    const tooltipElement = screen.queryByRole("tooltip");
    expect(tooltipElement).not.toBeInTheDocument();
});

test("renders Tooltip with custom Title and Support text", async () => {
    render(
        <ThemeProvider>
            <Tooltip title={customTitle} supportText={customSupportText}>
                <QuestionCircleOutlined />
            </Tooltip>
        </ThemeProvider>
    );
    const helpIcon = screen.getByRole("img");
    expect(helpIcon).toBeInTheDocument();
    fireEvent.mouseEnter(helpIcon);
    await waitFor(() => {
        const tooltipRender = screen.getByRole("tooltip");
        expect(tooltipRender).toBeInTheDocument();
        const titleRender = screen.getByText(customTitle);
        expect(titleRender).toBeInTheDocument();
        const supportTextRender = screen.getByText(customSupportText);
        expect(supportTextRender).toBeInTheDocument();
    });
});

describe("Render Tooltip with light/dark theme", () => {
    const tooltips = [{ theme: "light" }, { theme: "dark" }];
    const themeMap = { light: "light", dark: "dark" };
    test.each(tooltips)(`$theme Tooltip`, async ({ theme }) => {
        const { container } = render(
            <ThemeProvider>
                <Tooltip
                    title={customTitle}
                    supportText={customSupportText}
                    theme={themeMap[theme]}
                >
                    <QuestionCircleOutlined />
                </Tooltip>
            </ThemeProvider>
        );
        const helpIcon = screen.getByRole("img");
        expect(helpIcon).toBeInTheDocument();
        fireEvent.mouseEnter(helpIcon);
        await waitFor(() => {
            const tooltipRender = screen.getByRole("tooltip");
            expect(tooltipRender).toBeInTheDocument();
            const tooltipClass = container.getElementsByClassName(
                `theme-${theme}`
            );
            expect(tooltipClass.length).toBe(1);
        });
    });
});
