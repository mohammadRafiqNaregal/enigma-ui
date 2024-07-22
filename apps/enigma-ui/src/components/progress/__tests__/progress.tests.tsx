import React from "react";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@providers/themeProvider";
import { Progress } from "../progress";

describe("Default Progress", () => {
    test("should render progress", () => {
        render(
            <ThemeProvider>
                <Progress data-testid="progress" />
            </ThemeProvider>
        );
        const progressElement = screen.getByTestId("progress");
        expect(progressElement).toBeInTheDocument();
    });

    test("should render info", () => {
        render(
            <ThemeProvider>
                <Progress percent={30} showInfo />
            </ThemeProvider>
        );
        const infoElement = screen.getByText("30%");
        expect(infoElement).toBeInTheDocument();
    });

    test("should not render info", () => {
        render(
            <ThemeProvider>
                <Progress percent={30} showInfo={false} />
            </ThemeProvider>
        );
        expect(screen.queryByText("30%")).toBeFalsy();
    });

    test("should render progress with custom content", () => {
        render(
            <ThemeProvider>
                <Progress
                    percent={42}
                    format={(percent) => <div>Active Users {percent}%</div>}
                />
            </ThemeProvider>
        );
        expect(screen.queryByText("Active Users 42%")).toBeInTheDocument();
    });

    test("should render success if percent is 100", () => {
        render(
            <ThemeProvider>
                <Progress percent={100} />
            </ThemeProvider>
        );
        expect(screen.queryByRole("img")).toBeInTheDocument();
        expect(screen.getByTestId("success-icon")).toBeInTheDocument();
    });

    test("should render progress with exception", () => {
        render(
            <ThemeProvider>
                <Progress percent={10} status="exception" />
            </ThemeProvider>
        );

        expect(screen.getByTestId("exception-icon")).toBeInTheDocument();
    });
});
