const { readdirSync, writeFileSync } = require("fs");
const { resolve } = require("path");

const sourceDirectory = resolve(__dirname, "..", "src", "icons");

function getAllIconsDir(path) {
    const dirs = readdirSync(resolve(sourceDirectory, ...path), {
        withFileTypes: true,
    });

    if (dirs.length === 0) return [];

    return dirs
        .filter((dirent) => dirent.isDirectory())
        .map((dirent) => [
            path.concat([dirent.name]).join("/"),
            ...getAllIconsDir([...path, dirent.name]),
        ])
        .flat();
}

function generateIconsIndexFile() {
    const iconExports = getAllIconsDir([])
        .map((iconDir) => `export * from "./${iconDir}";`)
        .join("\n");
    writeFileSync(`${sourceDirectory}/index.ts`, `${iconExports}\n`, "utf-8");
}

generateIconsIndexFile();
