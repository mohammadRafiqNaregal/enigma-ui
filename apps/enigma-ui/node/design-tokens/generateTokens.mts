import { resolve } from "path";
import { generateDesignTokensFromJson } from "../utils/tokens.mjs";

const __dirname = import.meta.dirname;

const baseDir = resolve(__dirname, "..", "..", "src");

// enigma tokens
generateDesignTokensFromJson({
    buildPaths: {
        tokensType: resolve(baseDir, "types", "tokens", "baseTokens.ts"),
        tokens: resolve(baseDir, "constants", "tokens", "baseTokens.ts"),
    },
    sources: `${__dirname}/enigma-tokens.json`,
    generateInternalTokens: true,
});

// pb web tokens
generateDesignTokensFromJson({
    buildPaths: {
        tokens: resolve(baseDir, "components", "theming", "pbWebTokens.ts"),
    },
    sources: `${__dirname}/pb-web-tokens.json`,
    generateInternalTokens: false,
});

// guardian tokens
generateDesignTokensFromJson({
    buildPaths: {
        tokens: resolve(baseDir, "components", "theming", "guardianTokens.ts"),
    },
    sources: `${__dirname}/guardian-tokens.json`,
    generateInternalTokens: false,
});
