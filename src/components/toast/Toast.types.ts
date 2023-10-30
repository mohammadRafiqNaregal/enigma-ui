import { ArgsProps } from "antd/es/notification/interface";

export type ToastConfig = Omit<ArgsProps, "type">;
export { GlobalConfigProps as GlobalToastConfig } from "antd/es/notification/interface";
