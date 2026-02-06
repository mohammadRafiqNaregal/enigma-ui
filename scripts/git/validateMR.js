// scripts/validate-mr-title.js
const { execSync } = require("child_process");

const ALLOWED_TYPES = ["Enhancement", "New Feature", "Fix", "Misc"];
const PACKAGE_LABELS = {
    UI: "enigma-ui",
    ICONS: "enigma-ui-icons",
};

const REQUIRED_DEV_LABEL = "DevTested";

const TITLE_REGEX =
    /^([A-Z]+-\d+)\s\|\s(Enhancement|New Feature|Fix|Misc)\s\|\s(.+)$/;

const {
    CI_MERGE_REQUEST_TITLE: title,
    CI_MERGE_REQUEST_LABELS: labels,
    CI_MERGE_REQUEST_TARGET_BRANCH_NAME: targetBranch,
} = process.env;

const fail = (message) => {
    console.error(`❌ ${message}`);
    process.exit(1);
};

const logValidation = (key, value) => console.log(`${key}: ${value}`);

const parseMRTitle = (title) => {
    const match = title.match(TITLE_REGEX);
    if (!match) {
        fail(
            `Merge Request title "${title}" is invalid.\nExpected format: <JIRA_ID> | Enhancement/New Feature/Fix/Misc | <Title>`
        );
    }
    return { jiraId: match[1], changeType: match[2], description: match[3] };
};

const parseLabels = (labelStr) => {
    return labelStr.split(",").map((label) => label.trim());
};

const getChangedFiles = (targetBranch) => {
    try {
        return execSync(`git diff --name-only origin/${targetBranch}...HEAD`, {
            encoding: "utf-8",
        })
            .split("\n")
            .map((f) => f.trim())
            .filter(Boolean);
    } catch (err) {
        fail(`Failed to fetch changed files using git.\n${err.message}`);
    }
};
if (!title) fail("MR title is not available.");
if (!labels)
    fail(
        "MR Labels is not available.\nAdd Label 'enigma-ui'/'enigma-ui-icon' and 'DevTested' to the MR."
    );

const { jiraId, changeType, description } = parseMRTitle(title);

logValidation("JIRA_ID", jiraId);
logValidation("Change Type", changeType);
logValidation("Description", description);

if (!ALLOWED_TYPES.includes(changeType)) {
    fail(
        `Invalid change type "${changeType}". Must be one of: ${ALLOWED_TYPES.join(", ")}`
    );
}

if (!description.trim()) fail("Title Message description is empty.");

const labelList = parseLabels(labels);

const hasUILabel = labelList.includes(PACKAGE_LABELS.UI);
const hasIconLabel = labelList.includes(PACKAGE_LABELS.ICONS);
const isDevTested = labelList.includes(REQUIRED_DEV_LABEL);

if (!hasUILabel && !hasIconLabel) {
    fail(
        "Missing package label. Must include either 'enigma-ui' or 'enigma-ui-icon'."
    );
}

if (hasUILabel && hasIconLabel) {
    fail(
        "MR cannot be labeled with both 'enigma-ui' and 'enigma-ui-icons'. Choose one."
    );
}

if (!isDevTested) {
    fail(`Missing "${REQUIRED_DEV_LABEL}" label. Must include 'DevTested'.`);
}

const changedFiles = getChangedFiles(targetBranch);
console.log("Changed Files:", changedFiles);

const modifiedUIFiles = changedFiles.some((file) =>
    file.startsWith(`apps/${PACKAGE_LABELS.UI}/`)
);
const modifiedIconsFiles = changedFiles.some((file) =>
    file.startsWith(`apps/${PACKAGE_LABELS.ICONS}/`)
);

if (hasIconLabel && modifiedUIFiles) {
    fail(
        "MR is labeled 'enigma-ui-icons' but contains changes in 'enigma-ui'."
    );
}
if (hasUILabel && modifiedIconsFiles) {
    fail(
        "MR is labeled 'enigma-ui' but contains changes in 'enigma-ui-icons'."
    );
}

console.log("✅ MR title, labels, and folder changes are valid.");
