/* eslint-disable import/no-named-as-default-member */
import path from "path";
import fs from "fs-extra";
import ts from "typescript";
import { flatten } from "flat";
import fg from "fast-glob";
import { program } from "commander";
import { baseTokens } from "../../../src/constants/tokens";
import { extractTokensPaths } from "./extractTokensPath.mjs";
import { getTokenVariables } from "./extractTokenVariables.mjs";

program.option("-s, --skip-cache [flag]", "Update tokens usage cache", false);

program.parse();

const __dirname = import.meta.dirname;

const baseDesignTokens = flatten<
    typeof baseTokens,
    Record<string, string | number>
>(baseTokens);

const EXCLUDED_COMPONENTS = ["theming"];

function createProgramFromTsConfig(tsConfigPath: string): ts.Program {
    const configFile = ts.readJsonConfigFile(tsConfigPath, ts.sys.readFile);
    const configFileContent = ts.parseJsonSourceFileConfigFileContent(
        configFile,
        ts.sys,
        path.dirname(tsConfigPath)
    );
    return ts.createProgram(
        configFileContent.fileNames,
        configFileContent.options
    );
}

function extractFileTokens(filePath: string): string[] {
    const tsConfigPath = path.resolve(
        __dirname,
        "..",
        "..",
        "..",
        "tsconfig.json"
    ); // Adjust this path if your tsconfig.json is located elsewhere
    const program = createProgramFromTsConfig(tsConfigPath);
    const sourceFile = program.getSourceFile(filePath);
    const checker = program.getTypeChecker();
    if (!sourceFile) {
        console.error("Source file not found:", filePath);
        return [];
    }

    const tokenVariables = getTokenVariables(checker, sourceFile);

    const allComponentDesignTokens = extractTokensPaths(checker, sourceFile, [
        ...tokenVariables,
    ]);

    return allComponentDesignTokens.filter(
        (tokenPath) => !!baseDesignTokens[tokenPath]
    );
}

function getComponentFiles(componentDirectory: string) {
    return fg
        .sync(`${componentDirectory}/**`, {
            onlyFiles: true,
        })
        .filter(
            (file) =>
                !file.endsWith(".stories.tsx") && !file.endsWith(".tests.tsx")
        );
}

function getAllComponentsDesignTokens(): Record<string, string[]> {
    const componentDirectories = fg.sync(
        `${__dirname}/../../../src/components/*`,
        {
            onlyDirectories: true,
        }
    );

    const extractedDesignTokens: Record<string, string[]> = {};

    for (const componentDir of componentDirectories) {
        const componentFiles = getComponentFiles(componentDir);
        const componentName = componentDir.split("/").pop();
        if (componentName) {
            if (EXCLUDED_COMPONENTS.includes(componentName)) continue;
            console.log("Extracting tokens for component: ", componentName);
            extractedDesignTokens[componentName] = [
                ...componentFiles.reduce((_componentTokens, filePath) => {
                    const fileTokens = extractFileTokens(filePath);
                    return new Set([..._componentTokens, ...fileTokens]);
                }, new Set<string>()),
            ];
        }
    }
    return extractedDesignTokens;
}

function generateComponentsTokensJson() {
    const tokensJsonPath = path.resolve(
        __dirname,
        "..",
        "..",
        "..",
        ".storybook",
        "tokens-usage.json"
    );

    const skipCache = program.opts().skipCache;

    if (fs.existsSync(tokensJsonPath) && !skipCache) {
        console.log(
            "Tokens Usage File already exists! Please use '--skip-cache' option"
        );
        return;
    }

    const designTokens = getAllComponentsDesignTokens();

    fs.ensureFileSync(tokensJsonPath);

    fs.writeFileSync(tokensJsonPath, JSON.stringify(designTokens));
}

generateComponentsTokensJson();
