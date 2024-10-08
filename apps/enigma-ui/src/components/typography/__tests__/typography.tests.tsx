import React from "react";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@providers/themeProvider";
import { baseTokens } from "@constants/tokens";
import Typography from "../typography";

describe("render Title", () => {
    const levelVariants = [
        { level: 1, fontSize: "32px" },
        { level: 2, fontSize: "24px" },
        { level: 3, fontSize: "20px" },
        { level: 4, fontSize: "16px" },
        { level: 5, fontSize: "14px" },
        { level: 6, fontSize: "12px" },
    ] as const;

    levelVariants.forEach((variant) => {
        test(`renders h${variant.level} Title`, () => {
            render(
                <ThemeProvider>
                    <Typography.Title level={variant.level}>
                        This is h{variant.level} Title
                    </Typography.Title>
                </ThemeProvider>
            );
            const element = screen.getByText(`This is h${variant.level} Title`);
            expect(element).toBeInTheDocument();
            const style = window.getComputedStyle(element);
            expect(style.fontSize).toBe(variant.fontSize);
        });
    });

    const colorVariants = [
        { type: "warning", tokenName: "textCaution" },
        { type: "success", tokenName: "textSuccess" },
        { type: "secondary", tokenName: "textSecondary" },
        { type: "danger", tokenName: "textDanger" },
    ] as const;
    colorVariants.forEach((colorVariant) => {
        test(`renders ${colorVariant.type} Title`, () => {
            render(
                <ThemeProvider>
                    <Typography.Title type={colorVariant.type}>
                        This is {colorVariant.type} Title
                    </Typography.Title>
                </ThemeProvider>
            );
            const element = screen.getByText(
                `This is ${colorVariant.type} Title`
            );
            expect(element).toBeInTheDocument();
            expect(element).toHaveStyle({
                color: baseTokens.color.text[colorVariant.tokenName],
            });
        });
    });

    test(`renders bold Title`, () => {
        render(
            <ThemeProvider>
                <Typography.Title strong>This is bold Title</Typography.Title>
            </ThemeProvider>
        );
        const element = screen.getByText(`This is bold Title`);
        expect(element).toBeInTheDocument();
        const style = window.getComputedStyle(element);
        expect(style.fontWeight).toBe("bold");
    });
});

describe("render Text", () => {
    const levelVariants = [{ level: 1 }, { level: 2 }, { level: 3 }] as const;

    levelVariants.forEach((variant) => {
        test(`renders B${variant.level} Text`, () => {
            render(
                <ThemeProvider>
                    <Typography.Text level={variant.level}>
                        This is B{variant.level} Title
                    </Typography.Text>
                </ThemeProvider>
            );
            const element = screen.getByText(`This is B${variant.level} Title`);
            expect(element).toBeInTheDocument();
        });
    });
});

describe("render Code", () => {
    const levelVariants = [
        { level: 1, fontSize: "14px" },
        { level: 2, fontSize: "12px" },
    ] as const;

    levelVariants.forEach((variant) => {
        test(`renders C${variant.level} Code`, () => {
            render(
                <ThemeProvider>
                    <Typography.Code level={variant.level}>
                        This is C{variant.level} Title
                    </Typography.Code>
                </ThemeProvider>
            );
            const element = screen.getByText(`This is C${variant.level} Title`);
            expect(element).toBeInTheDocument();
            expect(element).toHaveStyle({ "font-size": variant.fontSize });
        });
    });
});

describe("render FootNote", () => {
    test(`renders FootNote`, () => {
        render(
            <ThemeProvider>
                <Typography.Footnote>This is a Footnote</Typography.Footnote>
            </ThemeProvider>
        );
        const element = screen.getByText("This is a Footnote");
        expect(element).toBeInTheDocument();
        expect(element).toHaveStyle({
            "font-size": "10px",
            "font-weight": 500,
        });
    });

    test(`renders bold FootNote`, () => {
        render(
            <ThemeProvider>
                <Typography.Footnote strong>
                    This is a Footnote
                </Typography.Footnote>
            </ThemeProvider>
        );
        const element = screen.getByText("This is a Footnote");
        expect(element).toBeInTheDocument();
        expect(element).toHaveStyle({
            "font-weight": 700,
        });
    });
});
