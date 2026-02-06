import { DocsContainer, Source } from "@storybook/addon-docs/blocks";
import componentTokens from "./tokens-usage.json";
import { ComponentProps, useMemo } from "react";
import React from "react";
import { TokensUsageTable } from "../src/docs/Theming";
import { H3, H1 } from "storybook/internal/components";

interface IDocumentInfo {
    title?: string;
    description?: string;
    whenToUse?: string[];
    importList?: string[];
    usage?: string;
}

export const DocsWrapper = ({
    children,
    context,
    ...props
}: ComponentProps<typeof DocsContainer>) => {
    const parameters = context.componentStories()?.[0]?.parameters || {};
    const componentFilePath = parameters?.fileName;
    const docInfo: IDocumentInfo = parameters?.docs || {};

    const usedTokens = useMemo(() => {
        if (!componentFilePath) return [];
        const fileName = componentFilePath
            .match(/components\/[^/]+/)[0]
            .split("/")
            .pop();
        return componentTokens[fileName];
    }, [componentFilePath]);

    return (
        <DocsContainer context={context} {...props}>
            {docInfo.title && <H1 id="component-title">{docInfo.title}</H1>}
            {docInfo.description && <p>{docInfo.description}</p>}
            {docInfo.whenToUse?.length && (
                <div>
                    <H3 id="when-to-use">✅ When to Use</H3>
                    <ul>
                        {docInfo.whenToUse.map((item: string) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </div>
            )}
            {docInfo?.importList?.length && (
                <div>
                    <H3 id="import-name">📦 Import</H3>
                    <Source
                        code={`import { ${docInfo.importList.join(", ")} } from '@phonepe/enigma-ui';`}
                        language="tsx"
                    />
                </div>
            )}
            {docInfo.usage && (
                <div>
                    <H3 id="usage">💡 Example Usage</H3>
                    <Source code={docInfo.usage} language="tsx" />
                </div>
            )}
            <div>{children}</div>
            {usedTokens?.length > 0 && (
                <div>
                    <H3 id="component-supported-tokens">Supported Tokens</H3>
                    <TokensUsageTable tokens={usedTokens} />
                </div>
            )}
        </DocsContainer>
    );
};
