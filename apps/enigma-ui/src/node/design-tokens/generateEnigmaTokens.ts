import { resolve } from "path";
import { generateDesignTokensFromJson } from "../utils/tokensGenerator";

const baseDir = resolve(__dirname, "..", "..");

// enigma tokens
generateDesignTokensFromJson({
    buildPaths: {
        tokensType: resolve(baseDir, "types", "tokens", "baseTokens.ts"),
        tokens: resolve(baseDir, "constants", "tokens", "baseTokens.ts"),
    },
    sources: [
        `${__dirname}/enigma-tokens.json`,
        `${__dirname}/text-tokens.json`,
    ],
    generateInternalTokens: true,
});

// pb web tokens
generateDesignTokensFromJson({
    buildPaths: {
        tokens: resolve(baseDir, "docs", "Theming", "pbWebTokens.ts"),
    },
    sources: [
        `${__dirname}/pb-web-tokens.json`,
        `${__dirname}/text-tokens.json`,
    ],
    generateInternalTokens: false,
});

// guardian tokens
generateDesignTokensFromJson({
    buildPaths: {
        tokens: resolve(baseDir, "docs", "Theming", "guardianTokens.ts"),
    },
    sources: [
        `${__dirname}/guardian-tokens.json`,
        `${__dirname}/text-tokens.json`,
    ],
    generateInternalTokens: false,
});
