import InternalLayout, { Content, Header, Sider } from "./layout";

type InternalLayoutType = typeof InternalLayout;

type CompoundedComponent = InternalLayoutType & {
    Header: typeof Header;
    Content: typeof Content;
    Sider: typeof Sider;
};

const Layout = InternalLayout as CompoundedComponent;

Layout.Header = Header;
Layout.Content = Content;
Layout.Sider = Sider;

export default Layout;
