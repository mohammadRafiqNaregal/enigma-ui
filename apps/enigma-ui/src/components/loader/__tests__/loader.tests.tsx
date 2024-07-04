import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { Alert } from "antd";
import { Loader } from "../loader";

describe("Simple Children Large Loader", () => {
    test("Renders children large Loader", () => {
        const { container } = render(
            <Loader size="large">
                <Alert
                    message="Alert message title"
                    data-testid="alert-default"
                    description="Further details about the context of this alert."
                    type="info"
                />
            </Loader>
        );
        const loader = screen.getByTestId("default");
        expect(loader).toBeInTheDocument();
        const loaderChildElement = screen.getByTestId("alert-default");
        expect(loaderChildElement).toBeInTheDocument();
        const loaderElement = container.getElementsByClassName("ant-spin-lg");
        expect(loaderElement.length).toBe(1);
    });
});

describe("Render Loader", () => {
    type SpinSizes = "small" | "default" | "large";
    const loaders = [
        { size: "default" as SpinSizes },
        { size: "small" as SpinSizes },
        { size: "large" as SpinSizes },
    ];

    test.each(loaders)(`$type Loader`, async ({ size }) => {
        render(<Loader size={size} />);
        waitFor(() => {
            const loader = screen.getByTestId(size);
            expect(loader).toBeInTheDocument();
        });
    });
});
