import React from "react";
import { render, screen } from "@testing-library/react";
import { Alert } from "antd";
import { Loader } from "../loader";

describe("Simple Children Default Loader", () => {
    test("Renders children default Loader", () => {
        render(
            <Loader size="default" content="Load">
                <Alert
                    message="Alert message title"
                    data-testid="alert-default"
                    description="Further details about the context of this alert."
                    type="info"
                />
            </Loader>
        );
        const loaderElement = screen.getByTestId("default");
        expect(loaderElement).toBeInTheDocument();
        const loaderText = screen.getByText("Load");
        expect(loaderText).toBeInTheDocument();
        const loaderChildElement = screen.getByTestId("alert-default");
        expect(loaderChildElement).toBeInTheDocument();
    });
});

describe("Simple Loader", () => {
    test("Renders Loader", () => {
        const { container } = render(<Loader size="small" content="Loading" />);
        const loaderElement = screen.getByTestId("default");
        expect(loaderElement).toBeInTheDocument();
        const loaderText = screen.getByText("Loading");
        expect(loaderText).toBeInTheDocument();
        const loaderClass = container.getElementsByClassName("ant-spin-sm");
        expect(loaderClass.length).toBe(1);
    });
});

describe("Simple large Loader", () => {
    test("Renders large Loader", () => {
        const { container } = render(<Loader size="large" content="" />);
        const loaderElement = screen.getByTestId("default");
        expect(loaderElement).toBeInTheDocument();
        const loaderText = screen.queryByText("Load");
        expect(loaderText).not.toBeInTheDocument();
        const loaderClass = container.getElementsByClassName("ant-spin-lg");
        expect(loaderClass.length).toBe(1);
    });
});
