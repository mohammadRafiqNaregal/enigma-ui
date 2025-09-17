import { join } from "path";
import { camelCase, setWith, capitalize, upperFirst } from "lodash";
import { compile, JSONSchema } from "json-schema-to-typescript";
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
import StyleDictionary from "style-dictionary";
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
import { getTypeScriptType } from "style-dictionary/utils";
import {
    TransformedToken,
    FormatFnArguments,
    PlatformConfig,
} from "style-dictionary/types";
import { getFormattedContent } from "./formatting.js";

interface ITypescriptSchema {
    title?: string;
    type: string;
    properties?: Record<string, Partial<ITypescriptSchema>>;
    additionalProperties?: boolean;
}

function getTokenValueType(value: unknown) {
    if (value instanceof Object) {
        const objectTsType: ITypescriptSchema = {
            type: "object",
            properties: {},
            additionalProperties: false,
        };

        for (const [key, val] of Object.entries(value)) {
            objectTsType.properties![key] = getTokenValueType(val);
        }
        return objectTsType;
    }
    return {
        type: getTypeScriptType(value),
        additionalProperties: false,
    };
}

export interface ITokensGeneratorConfig {
    buildPaths: {
        /**
         * path to generate tokens types file
         */
        tokensType?: string;
        /**
         * path to generate tokens object file
         */
        tokens: string;
    };
    /**
     * Path of your tokens json file.
     * Supports wildcard
     */
    sources: string[];
    generateInternalTokens?: boolean;
}

const INTERNAL_TOKENS_FILE = "internalTokens.ts";

function getBuildDirectoryAndFileName(path: string = "") {
    const pathFragments = path.split("/");
    const fileName = pathFragments.pop() ?? "";
    return {
        directory: pathFragments.join("/"),
        fileName,
    };
}

function markAllPropertiesRequired(typesJson: JSONSchema): JSONSchema {
    if (typesJson?.type !== "object") return typesJson;
    for (const typeJson of Object.values(typesJson.properties || {})) {
        markAllPropertiesRequired(typeJson);
    }
    typesJson.required = Object.keys(typesJson.properties || {});
    return typesJson;
}

function getProcessedTokens(
    tokens: TransformedToken[],
    extractSource = true,
    tokenPathMapper?: (path: string[]) => string,
    tokenValueMapper?: (token: TransformedToken) => {
        fallbackValue: ITypescriptSchema;
        value?: ITypescriptSchema;
    }
) {
    const processedTokens = {};
    for (const token of tokens) {
        if (!token.isSource === extractSource) continue;
        const tokenPathList = token.path.map((key, index) => {
            if (index > 0 && token.path[index - 1] === "component")
                return capitalize(camelCase(key));

            if (index < token.path.length - 1) return camelCase(key);

            if (/^\d+$/.test(key))
                return camelCase(`${token.path[index - 1]}-${key}`);

            if (token.path[index - 1] === key) return "default";

            return camelCase(key);
        });

        // remove `component` key from object structure
        const cleanedTokenPathList = tokenPathList.filter(
            (path) => path !== "component"
        );

        const tokenPath =
            tokenPathMapper?.(cleanedTokenPathList) ??
            cleanedTokenPathList.join(".");
        const { fallbackValue: fallbackTokenValue, value: tokenValue } =
            tokenValueMapper?.(token) ?? {
                value: token.$value,
            };

        setWith(processedTokens, tokenPath, tokenValue, (value) => {
            if (!value) {
                return structuredClone(fallbackTokenValue);
            }
        });
    }
    return processedTokens;
}

StyleDictionary.registerFormat({
    name: "typescript/slim-object",
    format: async function ({ dictionary, file }: FormatFnArguments) {
        const processedTokens = getProcessedTokens(
            dictionary.allTokens,
            file.destination !== INTERNAL_TOKENS_FILE
        );

        const header = `/**
        * This file was automatically generated using style dictionary. Do not edit directly.
        */`;

        const tokensContent = `
        ${header}
        
        export const ${camelCase(
            file.destination?.replace(".ts", "")
        )} = ${JSON.stringify(processedTokens, null, 4)};`;

        return await getFormattedContent(tokensContent, ".ts");
    },
});

StyleDictionary.registerFormat({
    name: "typescript/slim-object-typings",
    format: async function ({ dictionary, file }: FormatFnArguments) {
        const tokensTypeSchema = getProcessedTokens(
            dictionary.allTokens,
            file.destination !== INTERNAL_TOKENS_FILE,
            (path) => path.join(".properties."),
            (token) => ({
                value: {
                    ...getTokenValueType(token.$value),
                    description: token.$description,
                },
                fallbackValue: {
                    type: "object",
                    additionalProperties: false,
                    properties: {},
                },
            })
        );

        const tsSchema = await compile(
            markAllPropertiesRequired({
                type: "object",
                properties: tokensTypeSchema,
                additionalProperties: false,
            }),
            `I${upperFirst(file.destination?.replace(".ts", ""))}`
        );
        return await getFormattedContent(tsSchema, ".ts");
    },
});

/**
 * Added to support 6 character and 8 character hex codes
 * Style Dictionary only supports only one of them at a time
 */
StyleDictionary.registerTransform({
    name: "color/advancedHex",
    type: "value",
    transitive: true,
    filter: (token: TransformedToken) => {
        return (
            token.attributes?.category === "Color" &&
            /^#[0-9a-zA-Z]{8}$/.test(token.original["$value"])
        );
    },
    transform: (token: TransformedToken) => {
        return token.original["$value"];
    },
});

export async function generateDesignTokensFromJson({
    buildPaths,
    sources,
    generateInternalTokens = false,
}: ITokensGeneratorConfig) {
    const { tokensType, tokens } = buildPaths;

    const { directory: tokensDir, fileName: tokensFileName } =
        getBuildDirectoryAndFileName(tokens);
    const { directory: tokensTypeDir, fileName: tokensTypeFileName } =
        getBuildDirectoryAndFileName(tokensType);

    const baseTokens = join(
        __dirname,
        "..",
        "assets",
        "primitives-tokens.json"
    );

    const platforms: PlatformConfig = {
        js: {
            transformGroup: "js",
            transforms: ["color/advancedHex", "shadow/css/shorthand"],
            buildPath: `${tokensDir}/`,
            files: [
                {
                    destination: tokensFileName,
                    format: "typescript/slim-object",
                },
                ...(generateInternalTokens
                    ? [
                          {
                              destination: INTERNAL_TOKENS_FILE,
                              format: "typescript/slim-object",
                          },
                      ]
                    : []),
            ],
        },
    };

    if (tokensTypeDir && tokensTypeFileName) {
        platforms["ts"] = {
            transformGroup: "js",
            transforms: ["color/advancedHex", "shadow/css/shorthand"],
            buildPath: `${tokensTypeDir}/`,
            files: [
                {
                    destination: tokensTypeFileName,
                    format: "typescript/slim-object-typings",
                },
                ...(generateInternalTokens
                    ? [
                          {
                              destination: INTERNAL_TOKENS_FILE,
                              format: "typescript/slim-object-typings",
                          },
                      ]
                    : []),
            ],
        };
    }

    const styleDictionary = new StyleDictionary(
        {
            source: [...sources],
            include: [baseTokens],
            platforms,
        },
        { verbosity: "verbose" }
    );

    await styleDictionary.buildAllPlatforms();
}

export async function generateDesignTokens(
    config: Omit<ITokensGeneratorConfig, "generateInternalTokens">
) {
    return generateDesignTokensFromJson({
        ...config,
        generateInternalTokens: false,
    });
}
