import { SpinProps as antdLoaderProps } from "antd";

const SpinSizes = ["small", "default", "large"] as const;
type SpinSize = (typeof SpinSizes)[number];
export interface LoaderProps extends antdLoaderProps {
    size: SpinSize;
    content: string;
}
