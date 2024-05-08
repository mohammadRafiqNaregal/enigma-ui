import React from "react";
import { render } from "@testing-library/react";
import { Layout } from "../";
const { Sider, Content, Header } = Layout;

describe("<Layout />", () => {
    test("renders Layout component without crashing", () => {
        render(<Layout />);
    });

    test("renders Header component without crashing", () => {
        render(<Header />);
    });

    test("renders Sider component without crashing", () => {
        render(<Sider />);
    });

    test("renders Content component without crashing", () => {
        render(<Content />);
    });

    test("correctly renders Layout with Sider, Content and Header", () => {
        const { getByTestId } = render(
            <Layout>
                <Sider>
                    <span data-testid="sider-child">Sider</span>
                </Sider>
                <Layout>
                    <Header>
                        <span data-testid="header-child">Header</span>
                    </Header>
                    <Content>
                        <span data-testid="content-child">Content</span>
                    </Content>
                </Layout>
            </Layout>
        );
        expect(getByTestId("sider-child")).toBeInTheDocument();
        expect(getByTestId("header-child")).toBeInTheDocument();
        expect(getByTestId("content-child")).toBeInTheDocument();
    });
});
