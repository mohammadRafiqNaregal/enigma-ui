import { getFileUrl, SourceLinkParameter } from "storybook-addon-source-link";

const { NODE_ENV, STORYBOOK_CI_COMMIT_BRANCH } = process.env;

const getGitlabUrl = (path: string) => {
    return `https://gitlab.phonepe.com/web/web-platforms/enigma-ui/-/tree/${STORYBOOK_CI_COMMIT_BRANCH}/apps/enigma-ui${path.replace(/^\./, "")}`;
};

/**
 * Utility for source link parameter links in Storybook.
 */
export const sourceAddonLinks = {
    "story-gitlab": ({ importPath }: { importPath?: string }) => {
        if (!importPath || NODE_ENV === "development") return undefined;
        return {
            label: `${importPath} (Gitlab Story)`,
            href: getGitlabUrl(importPath),
            icon: "GitlabIcon",
        };
    },
    "component-gitlab": ({ importPath }: { importPath?: string }) => {
        if (!importPath || NODE_ENV === "development") return undefined;
        const componentPath = importPath.replace(/\.stories\.tsx?$/, ".tsx");
        return {
            label: `${componentPath} (Gitlab Component)`,
            href: getGitlabUrl(componentPath),
            icon: "GitlabIcon",
        };
    },
    "component-editor": ({ rootPath, importPath }) => {
        if (!rootPath) return undefined;
        const componentPath = importPath.replace(/\.stories\.tsx?$/, ".tsx");
        const componentFileUrl = getFileUrl(rootPath, componentPath);
        return {
            label: `${componentPath} (VSCode - Component)`,
            href: `vscode://${componentFileUrl.href}`,
            icon: "VSCodeIcon",
        };
    },
    "story-editor": ({
        importPath,
        rootPath,
    }: {
        importPath?: string;
        rootPath?: string;
    }) => {
        if (!rootPath || !importPath) return undefined;
        const fileUrl = getFileUrl(rootPath, importPath);
        return {
            label: `${importPath} (VSCode - Story)`,
            href: `vscode://${fileUrl.href}`,
            icon: "VSCodeIcon",
        };
    },
    "addon-powered-by": () => undefined,
} satisfies SourceLinkParameter["links"];
