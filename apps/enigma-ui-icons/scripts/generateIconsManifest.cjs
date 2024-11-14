const { resolve } = require("path");
const fg = require("fast-glob");
const fs = require("fs-extra");
const { groupBy } = require("lodash");

const iconsDir = resolve(__dirname, "..", "src", "icons");
const iconsManifestPath = resolve(
    __dirname,
    "..",
    "assets",
    "icons-manifest.json"
);

async function getIcons() {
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
