import { execSync } from "child_process";

const { FEATURE_ENV, BUILD_BRANCH = "" } = process.env;

console.log("Building Storybook...");
console.log("Feature Environment:", FEATURE_ENV);
console.log("Build Branch:", BUILD_BRANCH);

function buildStorybook() {
    if (FEATURE_ENV === "staging") {
        execSync(
            `storybook build --preview-url="/${BUILD_BRANCH}/iframe.html" --force-build-preview`,
            { stdio: "inherit" }
        );
    } else {
        execSync(`storybook build`, { stdio: "inherit" });
    }
}

buildStorybook();
