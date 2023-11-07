const pathModuleNameMapper = require("tsconfig-paths-jest");
const tsconfig = require("./tsconfig.json");

const moduleNameMapper = pathModuleNameMapper(tsconfig);

/** @type {import('jest').Config} */
module.exports = {
    preset: "ts-jest",
    testEnvironment: "jsdom",
    transform: {
        "^.+\\.(t)sx?$": "ts-jest",
    },
    setupFilesAfterEnv: ["<rootDir>/src/setupTests.ts"],
    moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json", "node"],
    coverageDirectory: "build/coverage",
    testPathIgnorePatterns: ["node_modules", "<rootDir>/build/"],
    moduleNameMapper: {
        ...moduleNameMapper,
        "\\.(css|scss)$": "identity-obj-proxy",
    },
};
