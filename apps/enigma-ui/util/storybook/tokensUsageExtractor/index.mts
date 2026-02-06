/* eslint-disable import/no-named-as-default-member */
import path from "path";
import fs from "fs-extra";
import ts from "typescript";
import { flatten } from "flat";
import fg from "fast-glob";
import { findWorkspaceDir } from "@pnpm/find-workspace-dir";
import { baseTokens } from "../../../src/constants/tokens";
import { extractTokensPaths } from "./extractTokensPath.mjs";
import { getTokenVariables } from "./extractTokenVariables.mjs";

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

    // Override moduleResolution to 'node' for TypeScript API compatibility
    // The 'bundler' option is not supported by the TypeScript compiler API
    const options = {
        ...configFileContent.options,
        moduleResolution: ts.ModuleResolutionKind.NodeJs,
    };

    return ts.createProgram(configFileContent.fileNames, options);
}

function extractFileTokens(filePath: string, program: ts.Program): string[] {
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
                ![
                    ".stories.tsx",
                    ".tests.tsx",
                    ".types.ts",
                    ".mock.ts",
                    "index.ts",
                ].some((excludedFilePattern) =>
                    file.endsWith(excludedFilePattern)
                )
        );
}

async function getAllComponentsDesignTokens(): Promise<
    Record<string, string[]>
> {
    const workspaceRoot = await findWorkspaceDir(process.cwd());
    const componentDirectories = fg.sync(
        `${workspaceRoot}/apps/enigma-ui/src/components/*`,
        {
            onlyDirectories: true,
        }
    );
    const tsConfigPath = path.resolve(
        workspaceRoot!,
        "apps",
        "enigma-ui",
        "tsconfig.json"
    );

    const program = createProgramFromTsConfig(tsConfigPath);

    const extractedDesignTokens: Record<string, string[]> = {};

    for (const componentDir of componentDirectories) {
        const componentFiles = getComponentFiles(componentDir);
        const componentName = componentDir.split("/").pop();
        if (componentName) {
            if (EXCLUDED_COMPONENTS.includes(componentName)) continue;
            console.log("Extracting tokens for component: ", componentName);
            extractedDesignTokens[componentName] = [
                ...componentFiles.reduce((_componentTokens, filePath) => {
                    const fileTokens = extractFileTokens(filePath, program);
                    return new Set([..._componentTokens, ...fileTokens]);
                }, new Set<string>()),
            ];
        }
    }
    return extractedDesignTokens;
}

async function generateComponentsTokensJson() {
    const tokensJsonPath = process.argv[2];

    const designTokens = await getAllComponentsDesignTokens();

    fs.ensureFileSync(tokensJsonPath);

    fs.writeFileSync(tokensJsonPath, JSON.stringify(designTokens));
}

generateComponentsTokensJson();
