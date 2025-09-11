const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const REPO_URL = ` "https://gitlab.phonepe.com/${process.env.CI_PROJECT_URL}/-/commit`;
const allowedTypes = ["Enhancement", "New Feature", "Fix"];
const typeRegex = /\|\s*(.*?)\s*\|/;

// Utility function to execute shell commands
const runCommand = (command) => execSync(command, { encoding: "utf8" }).trim();

// Fetch repository root directory
const getRepoRoot = () => runCommand("git rev-parse --show-toplevel");

// Fetch version from package.json
const getVersion = (packagePath) => {
    const packageJson = JSON.parse(fs.readFileSync(packagePath, "utf8"));
    return packageJson.version;
};

// Check if a tag exists
const tagExists = (version) => {
    try {
        runCommand(`git rev-parse ${version}`);
        return true;
    } catch {
        return false;
    }
};

// Fetch the latest tag
const getLastTag = () => {
    try {
        return runCommand("git describe --tags --abbrev=0");
    } catch {
        return null;
    }
};

// Fetch commits between the last tag and HEAD
const getCommits = (lastTag) => {
    const log = runCommand(
        `git log ${lastTag}..HEAD --no-merges --invert-grep --grep='^Misc:' --pretty=format:"%h|%s"`
    );
    const commits = log
        .split("\n")
        .filter(Boolean)
        .map((line) => {
            const [hash, ...messageParts] = line.split("|");
            return {
                hash: hash.trim(),
                message: messageParts.join("|").trim(),
            };
        });

    return commits.filter(({ hash }) => {
        try {
            const changedFiles = runCommand(
                `git diff-tree --no-commit-id --name-only -r ${hash}`
            );
            return !changedFiles
                .split("\n")
                .some((file) => file.startsWith("apps/enigma-ui-icons/"));
        } catch (err) {
            console.error(`Failed to check files for commit ${hash}`, err);
            return false;
        }
    });
};

// Fetch author of a commit
const getAuthor = (hash) => ({
    name: runCommand(`git show -s --format='%an' ${hash}`),
    userName: runCommand(`git show -s --format='%ae' ${hash}`).replace(
        /@.*/,
        ""
    ),
});

// Clean commit message
const cleanMessage = (message, type) => message.replace(` ${type} |`, "");

// Build changelog entry
const buildEntry = (message, hash, author) => {
    const link = `[${hash}](${REPO_URL}/${hash})`;
    return `  - **${message} (${link} by [${author.name}](https://gitlab.phonepe.com/${author.userName}))**\n`;
};

// Main function to generate changelog
const generateChangelog = () => {
    const CI_DEFAULT_BRANCH = process.env.CI_DEFAULT_BRANCH;
    const CI_COMMIT_BRANCH = process.env.CI_COMMIT_BRANCH;

    console.log(`CI_DEFAULT_BRANCH: ${CI_DEFAULT_BRANCH}`);
    console.log(`CI_COMMIT_BRANCH: ${CI_COMMIT_BRANCH}`);

    if (CI_COMMIT_BRANCH !== CI_DEFAULT_BRANCH) {
        console.log(
            `Current branch (${CI_COMMIT_BRANCH}) is not the default branch (${CI_DEFAULT_BRANCH})`
        );
        return;
    }
    runCommand("git fetch --tags");

    const repoRoot = getRepoRoot();
    const packagePath = path.join(repoRoot, "apps/enigma-ui/package.json");
    const changelogPath = path.join(
        repoRoot,
        "apps/enigma-ui/src/docs/ChangeLog/EnigmaUI.mdx"
    );

    const version = getVersion(packagePath);
    const tagName = `v${version}`;

    if (tagExists(tagName)) {
        console.log(`Tag ${tagName} already exists. Skipping.`);
        return;
    }

    const lastTag = getLastTag();
    if (!lastTag) {
        console.error("No tags found.");
        process.exit(1);
    }

    console.log(
        `Generating changelog for version ${tagName} (Last tag: ${lastTag})`
    );

    const sections = {
        "New Feature": "",
        "Enhancement": "",
        "Fix": "",
        "Misc": "",
    };

    const commits = getCommits(lastTag);

    for (const { hash, message } of commits) {
        const author = getAuthor(hash);
        let type = "Misc";

        const match = message.match(typeRegex);

        if (match && allowedTypes.includes(match[1])) {
            type = match[1];
        }

        const cleanMsg = cleanMessage(message, type);
        const entry = buildEntry(cleanMsg, hash, author);

        sections[type] += entry;
    }

    let changelogBody = "";

    for (const [section, content] of Object.entries(sections)) {
        if (content.trim()) {
            changelogBody += `### ${section}s\n\n${content}\n`;
        }
    }

    if (!changelogBody.trim()) {
        changelogBody = "**No Changes**\n";
    }

    const changelogEntry = `## ${version}\n\n${changelogBody}`;

    let oldChangelog = "";
    if (fs.existsSync(changelogPath)) {
        oldChangelog = fs.readFileSync(changelogPath, "utf8");
    }
    fs.writeFileSync(changelogPath, `${changelogEntry}${oldChangelog}`);

    console.log(`Updated changelog at ${changelogPath}`);

    runCommand(`git tag -a "${tagName}" -m "Release version ${tagName}"`);
    runCommand(`git push origin tag ${tagName}`);
    console.log(`Tagged and pushed ${tagName}`);

    runCommand(`git add "${changelogPath}"`);
    runCommand(`git commit -m "Misc: update changelog for version ${tagName}"`);
    runCommand(`git push origin HEAD`);
    console.log("Committed and pushed changelog.");
};

generateChangelog();
