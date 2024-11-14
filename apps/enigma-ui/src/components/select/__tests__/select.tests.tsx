import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Select } from "../select";

const options = [
    {
        label: "Ankur Parihar",
        value: "@ankurparihar",
    },
    {
        label: "Malkeet Singh",
        value: "@malkeet.singh",
    },
    {
        label: "Rohit Singh",
        value: "@rohit.singh3",
    },
];

const TEST_ID = "enigma-select";
const SELECT_LABEL = "SELECT_LABEL";
const SELECT_HELPER_TEXT = "SELECT_HELPER_TEXT";

describe("Render select", () => {
    it("Renders select with options props", () => {
        render(<Select data-testid={TEST_ID} options={options} />);
        const radioElement = screen.queryByTestId(TEST_ID);
        expect(radioElement).toBeInTheDocument();
    });

    it("Renders select with tags mode", () => {
        const { container } = render(
            <Select data-testid={TEST_ID} options={options} mode="tags" />
        );
        const radioElement = screen.queryByTestId(TEST_ID);
        expect(radioElement).toBeInTheDocument();
        expect(
            container.getElementsByClassName("ant-select-selection-item")
        ).toBeTruthy();
    });

    it("Renders antd select class", () => {
        const { container } = render(
            <Select data-testid={TEST_ID} options={options} />
        );
        expect(
            container.getElementsByClassName("ant-select-item")
        ).toBeTruthy();
    });

    it("Render select with Options children", () => {
        render(
            <Select data-testid={TEST_ID}>
                {options.map(({ label, value }) => (
                    <Select.Option key={value} value={value}>
                        {label}
                    </Select.Option>
                ))}
            </Select>
        );
        const selectElement = screen.queryByTestId(TEST_ID);
        expect(selectElement).toBeInTheDocument();
    });

    it("Render Select with label and helper text", () => {
        render(
            <Select
                options={options}
                label={SELECT_LABEL}
                helperText={SELECT_HELPER_TEXT}
            />
        );
        expect(screen.queryByText(SELECT_LABEL)).toBeInTheDocument();
        expect(screen.queryByText(SELECT_HELPER_TEXT)).toBeInTheDocument();
    });
});

describe("Select open-close states", () => {
    it("Renders select with closed state", async () => {
        render(
            <Select data-testid={TEST_ID}>
                {options.map(({ label, value }) => (
                    <Select.Option
                        data-testid={value}
                        key={value}
                        value={value}
                    >
                        {label}
                    </Select.Option>
                ))}
            </Select>
        );
        const optionElements = options.map(({ value }) =>
            screen.queryByTestId(value)
        );
        optionElements.forEach((o) => expect(o).toBeNull());

        const selectElement = screen.queryByTestId(TEST_ID);
        expect(selectElement).toBeInTheDocument();
    });

    it("Renders select with open state", () => {
        render(
            <Select data-testid={TEST_ID} open>
                {options.map(({ label, value }) => (
                    <Select.Option
                        data-testid={value}
                        key={value}
                        value={value}
                    >
                        {label}
                    </Select.Option>
                ))}
            </Select>
        );
        const optionElements = options.map(({ value }) =>
            screen.queryByTestId(value)
        );
        optionElements.forEach((o) => expect(o).toBeInTheDocument());
    });
});
