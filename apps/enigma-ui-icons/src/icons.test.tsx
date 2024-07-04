import * as React from "react";
import { render, screen } from "@testing-library/react";
import klaw from "klaw";
import { IconSize } from "./icon.types";
import * as EnigmaIcons from "./icons";

const svgDirectory = "./flatIcons";
const colors = ["#424242", "#CD53B1", "#08348D", "#0AE093", "#8f3000"];
const sizeMap = {
    large: 32,
    medium: 24,
    small: 16,
};

describe("EnigmaIcons build tests", () => {
    test("number of generated components", () => {
        let fileCount = 0;
        klaw(svgDirectory)
            .on("data", (item) => {
                // return if not a file
                if (!item.stats.isFile()) return;
                fileCount++;
            })
            .on("end", () => {
                expect(fileCount).toBe(Object.keys(EnigmaIcons).length);
            });
    });
});

describe("EnigmaIcons integration tests", () => {
    // Iterate over each icon in EnigmaIcons
    Object.entries(EnigmaIcons).forEach(([iconName, IconComponent]) => {
        test(`renders ${iconName} correctly`, () => {
            render(<IconComponent data-testid={iconName} />);
            const iconElement = screen.getByTestId(iconName);
            expect(iconElement).toBeInTheDocument();
            expect(iconElement).toHaveAttribute("width", "24");
            expect(iconElement).toHaveAttribute("height", "24");
        });
        test(`sizes ${iconName} correctly`, () => {
            const size = IconSize.medium;
            render(<IconComponent data-testid={iconName} size={size} />);
            const iconElement = screen.getByTestId(iconName);
            expect(iconElement).toBeInTheDocument();

            expect(iconElement).toHaveAttribute("width", `${sizeMap[size]}`);
            expect(iconElement).toHaveAttribute("height", `${sizeMap[size]}`);
        });
        test(`color ${iconName} correctly`, () => {
            const color = colors[iconName.length % 5];
            render(<IconComponent data-testid={iconName} color={color} />);
            const iconElement = screen.getByTestId(iconName);
            expect(iconElement).toBeInTheDocument();

            expect(iconElement).toHaveAttribute("fill", "none");
            iconElement.querySelectorAll("*").forEach((e) => {
                const stroke = e.getAttribute("stroke");
                const fill = e.getAttribute("fill");
                if (fill) {
                    expect(fill).toBe(color);
                }
                if (stroke) {
                    expect(stroke).toBe(color);
                }
            });
        });
    });
});
