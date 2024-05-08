import React from "react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { ThemeProvider } from "@providers/themeProvider";
import { DescriptionBox } from "../descriptionBox";

const DESCRIPTION_TEXT = "description-box";
const TEST_STRING = "12345";
const MAX_LENGTH = 100;
const LABEL = "DESCRIPTION_LABEL";
const HELPER_TEXT = "DESCRIPTION_HELPER_TEXT";

describe("Simple DescriptionBox", () => {
    test("renders Simple DescriptionBox", () => {
        render(
            <ThemeProvider>
                <DescriptionBox data-testid={DESCRIPTION_TEXT} />
            </ThemeProvider>
        );
        const descriptionBoxElement = screen.getByTestId(DESCRIPTION_TEXT);
        expect(descriptionBoxElement).toBeInTheDocument();
    });
    test("user input for simple textBox", async () => {
        const user = userEvent.setup();
        const handleChange = jest.fn();
        render(
            <DescriptionBox
                data-testid={DESCRIPTION_TEXT}
                onChange={handleChange}
            />
        );
        const descriptionBoxElement =
            screen.getByTestId<HTMLInputElement>(DESCRIPTION_TEXT);

        if (descriptionBoxElement) {
            await user.type(descriptionBoxElement, "t");
            expect(descriptionBoxElement.value).toBe("t");
            await user.type(descriptionBoxElement, "e");
            expect(descriptionBoxElement.value).toBe("te");
            await user.type(descriptionBoxElement, "s");
            expect(descriptionBoxElement.value).toBe("tes");
            await user.type(descriptionBoxElement, "t");
            expect(descriptionBoxElement.value).toBe("test");
            expect(handleChange).toBeCalledTimes(4);
        }
    });
});

describe("Disabled Description Box", () => {
    test("render disabled input", () => {
        render(<DescriptionBox data-testid={DESCRIPTION_TEXT} disabled />);
        const descriptionBoxElement =
            screen.getByTestId<HTMLInputElement>(DESCRIPTION_TEXT);
        expect(descriptionBoxElement).toBeInTheDocument();
    });

    test("restrict user input for disabled textBox", async () => {
        const user = userEvent.setup();
        const handleChange = jest.fn();
        render(
            <DescriptionBox
                data-testid={DESCRIPTION_TEXT}
                onChange={handleChange}
                disabled
            />
        );
        const descriptionBoxElement =
            screen.getByTestId<HTMLInputElement>(DESCRIPTION_TEXT);
        expect(descriptionBoxElement).toBeInTheDocument(); // Assertion to ensure InputElement is not null
        if (descriptionBoxElement) {
            await user.type(descriptionBoxElement, "t");
            expect(descriptionBoxElement.value).toBe("");
            await user.type(descriptionBoxElement, "e");
            expect(descriptionBoxElement.value).toBe("");
            expect(handleChange).toBeCalledTimes(0);
        }
    });
});

describe("test show count", () => {
    it("displays character count if showCount prop is true", () => {
        const { getByText } = render(
            <DescriptionBox
                defaultValue={TEST_STRING}
                maxLength={MAX_LENGTH}
                showCount
            />
        );
        expect(
            getByText(`${TEST_STRING.length} / ${MAX_LENGTH}`)
        ).toBeInTheDocument();
    });

    it("increases height based on content lines if autoSize prop is true", async () => {
        const onInternalAutoSize = jest.fn();
        const DescriptionTestComp = (props = {}) => (
            <DescriptionBox
                data-testid={DESCRIPTION_TEXT}
                placeholder="Enter text"
                autoSize={{ minRows: 2, maxRows: 5 }}
                showCount
                {...props}
                {...{ onInternalAutoSize }}
            />
        );
        const { rerender } = render(DescriptionTestComp());
        expect(onInternalAutoSize).toHaveBeenCalledTimes(1);
        rerender(DescriptionTestComp({ value: "1111\n2222\n3333\n4444" }));
        expect(onInternalAutoSize).toHaveBeenCalledTimes(2);
        rerender(DescriptionTestComp({ value: "1111" }));
        expect(onInternalAutoSize).toHaveBeenCalledTimes(3);
    });
});

describe("test Label and Helper Text", () => {
    it("checks visibility of label", () => {
        const { getByText } = render(<DescriptionBox label={LABEL} />);
        expect(getByText(`${LABEL}`)).toBeInTheDocument();
    });

    it("checks visibility of helper Text", async () => {
        const { getByText } = render(
            <DescriptionBox helperText={HELPER_TEXT} />
        );
        expect(getByText(`${HELPER_TEXT}`)).toBeInTheDocument();
    });
});
