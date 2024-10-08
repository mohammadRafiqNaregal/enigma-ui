import { DocsContainer } from "@storybook/blocks";
import componentTokens from "./tokens-usage.json";
import { ComponentProps, useMemo } from "react";
import React from "react";
import { TokensUsageTable } from "../src/components/theming";
import { H3 } from "@storybook/components";

export const DocsWrapper = ({
    children,
    context,
    ...props
}: ComponentProps<typeof DocsContainer>) => {
    const componentFilePath =
        context.componentStories()?.[0]?.parameters?.fileName;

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
