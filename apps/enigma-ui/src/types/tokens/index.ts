import { ThemeConfig } from "antd";
import { AliasToken } from "antd/es/theme/internal";
import { ICustomTokens } from "./customTokens";
import { IInternalTokens } from "./internalTokens";
import { IBaseTokens } from "./baseTokens";

export type EnigmaTokens = AliasToken &
    ThemeConfig["components"] &
    IBaseTokens &
    IInternalTokens &
    ICustomTokens;

export type ConsumerTokens = IBaseTokens;

export { IBaseTokens } from "./baseTokens";
export { ICustomTokens } from "./customTokens";

export { IInternalTokens } from "./internalTokens";
