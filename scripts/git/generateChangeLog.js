const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const CI_DEFAULT_BRANCH = process.env.CI_DEFAULT_BRANCH;
const CI_COMMIT_BRANCH = process.env.CI_COMMIT_BRANCH;
const PACKAGE_NAME = process.env.PACKAGE_NAME;

const REPO_URL = `${process.env.CI_PROJECT_URL}/-/commit`;
const allowedTypes = ["Enhancement", "New Feature", "Fix"];
const typeRegex = /\|\s*(.*?)\s*\|/;
const releaseBranchPrefix = `release/${PACKAGE_NAME}/`;

const changeLogsFiles = {
    "enigma-ui": `EnigmaUI.mdx`,
    "enigma-ui-icons": `EnigmaUIIcons.mdx`,
};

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
        runCommand(`git rev-parse ${version} > /dev/null 2>&1`);
        return true;
    } catch {
        return false;
    }
};

// Fetch the latest tag
const getLastTag = (app) => {
    try {
        return runCommand(`git describe --tags --abbrev=0 --match "${app}/*"`);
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
            return changedFiles
                .split("\n")
                .some((file) => file.startsWith(`apps/${PACKAGE_NAME}/`));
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
    return `  -   **${message} (${link} by [${author.name}](https://gitlab.phonepe.com/${author.userName}))**\n`;
};

// Main function to generate changelog
const generateChangelog = () => {
    if (!CI_COMMIT_BRANCH.startsWith(releaseBranchPrefix)) {
        return;
    }

    console.log("✅ Generating changelog...");

    console.log(`CI_DEFAULT_BRANCH: ${CI_DEFAULT_BRANCH}`);
    console.log(`CI_COMMIT_BRANCH: ${CI_COMMIT_BRANCH}`);
    runCommand("git fetch --tags --force");
    runCommand("git fetch --prune --prune-tags");

    const repoRoot = getRepoRoot();
    const packagePath = path.join(
        repoRoot,
        `apps/${PACKAGE_NAME}/package.json`
    );
    const changelogPath = path.join(
        repoRoot,
        `apps/enigma-ui/src/docs/ChangeLog/${changeLogsFiles[PACKAGE_NAME]}`
    );

    const version = getVersion(packagePath);
    const tagName = `${PACKAGE_NAME}/${version}`;

    if (tagExists(tagName)) {
        console.log(`Tag ${tagName} already exists. Skipping...`);
        return;
    }

    const lastTag = getLastTag(PACKAGE_NAME);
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

    const changeType = {
        "New Feature": "New Features",
        "Enhancement": "Enhancements",
        "Fix": "Fixes",
        "Misc": "Misc",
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
            changelogBody += `### ${changeType[section]}\n\n${content}\n`;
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

    const changeLogStoryUrl = `https://enigma-ui-stage.phonepe.com/?path=/docs/change-log-${PACKAGE_NAME}--documentation`;

    runCommand(
        `git tag --no-sign -a "${tagName}" -m "Release version ${tagName}: ${changeLogStoryUrl}"`
    );
    runCommand(`git push --no-signed origin tag ${tagName}`);
    console.log(`Tagged and pushed ${tagName}`);

    runCommand(`git add "${changelogPath}" "${packagePath}"`);
    runCommand(
        `git commit -m "Misc: update changelog for version ${tagName}" -n`
    );
    runCommand(`git push origin HEAD:${CI_COMMIT_BRANCH}`);
    console.log("Committed and pushed changelog.");
};

generateChangelog();
