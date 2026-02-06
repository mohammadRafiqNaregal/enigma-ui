const pathModuleNameMapper = require("tsconfig-paths-jest");
const tsconfig = require("./tsconfig.json");

const moduleNameMapper = pathModuleNameMapper(tsconfig);

/** @type {import('jest').Config} */
module.exports = {
    preset: "ts-jest",
    testEnvironment: "./jest-environment.js",
    transform: {
        "^.+\\.(t)sx?$": [
            "ts-jest",
            {
                tsconfig: {
                    moduleResolution: "node",
                },
            },
        ],
    },
    roots: ["<rootDir>/src"],
    setupFilesAfterEnv: ["<rootDir>/src/setupTests.ts"],
    moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json", "node"],
    coverageDirectory: "./coverage/",
    coveragePathIgnorePatterns: [".stories.tsx", ".mock.ts"],
    testPathIgnorePatterns: ["node_modules", "<rootDir>/build/"],
    moduleNameMapper: {
        "\\.svg": "<rootDir>/src/__mocks__/svg.ts",
        "\\.svg?url": "<rootDir>/src/__mocks__/svg.js?url",
        "\\.ttf": "<rootDir>/src/__mocks__/font.ts",
        ...moduleNameMapper,
    },
};
