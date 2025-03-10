import { ITokensGeneratorConfig } from "./utils/tokensGenerator";

export { generateDesignTokens } from "./utils/tokensGenerator";

export type TokensGeneratorConfig = Omit<
    ITokensGeneratorConfig,
    "generateInternalTokens"
>;
