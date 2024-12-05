const { execSync } = require("child_process");
const { resolve } = require("path");
const { findWorkspaceDir } = require("@pnpm/find-workspace-dir");
const { program } = require("commander");
const fs = require("fs-extra");

program.option("-s, --skip-cache [flag]", "Skip storybook assets cache", false);

program.parse();

const skipCache = program.opts().skipCache;

async function prepareStoryBookAssets() {
    const workspaceRoot = await findWorkspaceDir(process.cwd());

    const scriptsToRun = [
        {
            scriptPath: "tokensUsageExtractor/index.mts",
            message: "Generating tokens usage...",
            assetPath: resolve(
                workspaceRoot,
                "apps",
                "enigma-ui",
                ".storybook",
                "tokens-usage.json"
            ),
        },
        {
            scriptPath: "generateIconsManifest.cjs",
            message: "Generating icons manifest...",
            assetPath: resolve(
                workspaceRoot,
                "apps",
                "enigma-ui",
                "src",
                "assets",
                "icons-manifest.json"
            ),
        },
    ];

    for (const { scriptPath, assetPath, message } of scriptsToRun) {
        if (fs.existsSync(assetPath) && !skipCache) {
            console.log(
                `${assetPath} asset already exists! Please 'pnpm prepare-storybook-assets --skip-cache' to update storybook assets`
            );
            continue;
        }

        console.log(message);
        try {
            execSync(`tsx ${resolve(__dirname, scriptPath)} ${assetPath}`, {
                encoding: "utf-8",
                stdio: "inherit",
            });
        } catch (err) {
            console.log(err);
        }
    }
}

prepareStoryBookAssets();
