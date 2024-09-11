import { ITokensGeneratorConfig } from "./tokens.mjs";

export { generateDesignTokens } from "./tokens.mjs";

export type TokensGeneratorConfig = Omit<
    ITokensGeneratorConfig,
    "generateInternalTokens"
>;
