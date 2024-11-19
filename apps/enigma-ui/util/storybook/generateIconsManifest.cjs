const { resolve } = require("path");
const fg = require("fast-glob");
const fs = require("fs-extra");
const { groupBy } = require("lodash");
const { findWorkspaceDir } = require("@pnpm/find-workspace-dir");

const iconsManifestPath = process.argv[2];

async function getIcons() {
    const workspaceRoot = await findWorkspaceDir(process.cwd());
    const iconsDir = resolve(
        workspaceRoot,
        "apps",
        "enigma-ui-icons",
        "src",
        "icons"
    );
    const files = await fg([`${iconsDir}/**/*.tsx`], { objectMode: true });
    return files.map((file) => {
        const iconGroup = file.path.replace(`${iconsDir}/`, "").split("/");
        iconGroup.pop();
        return {
            name: file.name.replace(/\.tsx$/, ""),
            group: iconGroup.join("/"),
        };
    });
}

async function generateManifest() {
    const icons = await getIcons();
    fs.ensureFileSync(iconsManifestPath);
    fs.writeFileSync(
        iconsManifestPath,
        JSON.stringify(groupBy(icons, (icon) => icon.group))
    );
}

generateManifest();
