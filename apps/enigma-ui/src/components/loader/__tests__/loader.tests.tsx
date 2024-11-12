import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { Alert } from "antd";
import { Loader } from "../loader";

describe("Simple Children Large Loader", () => {
    test("Renders children large Loader", () => {
        const { container } = render(
            <Loader size="large" data-testid="large">
                <Alert
                    message="Alert message title"
                    data-testid="alert-default"
                    description="Further details about the context of this alert."
                    type="info"
                />
            </Loader>
        );
        const loader = screen.getAllByTestId("large")[0].querySelector("svg");
        expect(loader).toBeInTheDocument();
        const loaderChildElement = screen.getByTestId("alert-default");
        expect(loaderChildElement).toBeInTheDocument();
        const loaderElement = container.getElementsByClassName("ant-spin-lg");
        expect(loaderElement.length).toBe(1);
    });
});

describe("Render Loader", () => {
    type SpinSizes = "small" | "medium" | "large";
    const loaders: { size: SpinSizes; fontSize: string }[] = [
        { size: "medium", fontSize: "48px" },
        { size: "small", fontSize: "32px" },
        { size: "large", fontSize: "56px" },
    ];

    test.each(loaders)(`$size Loader`, async ({ size, fontSize }) => {
        render(<Loader data-testid={size} size={size} />);
        const loader = screen.getAllByTestId(size)[0].querySelector("svg");

        await waitFor(() => {
            expect(loader).toHaveStyle({
                "font-size": fontSize,
            });
        });
    });
});
