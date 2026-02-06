import { danger, warn, message } from "danger";

// ============================================================================
// Configuration
// ============================================================================

const CONFIG = {
    MIN_DESCRIPTION_LENGTH: 10,
    MAX_PR_SIZE: 500,
} as const;

// ============================================================================
// Project-Specific Checks
// ============================================================================

/**
 * Check MR description length
 */
const checkMrDescription = (): void => {
    const description = danger.gitlab?.mr?.description || "";
    if (description.length < CONFIG.MIN_DESCRIPTION_LENGTH) {
        fail(
            `MR description is too short (${description.length} characters). Please add more details about the changes.`
        );
    }
};

/**
 * Check PR size - warn if too large
 */
const checkPrSize = (): void => {
    const changedFiles =
        danger.git.modified_files.length + danger.git.created_files.length;
    if (changedFiles > CONFIG.MAX_PR_SIZE) {
        warn(
            `This MR modifies ${changedFiles} files. Consider breaking it into smaller MRs for easier review.`
        );
    }
};

/**
 * Check if pnpm-lock.yaml is updated when package.json changes
 */
const checkLockfileSync = (): void => {
    const packageChanged = danger.git.modified_files.some((f) =>
        f.endsWith("package.json")
    );
    const lockfileChanged =
        danger.git.modified_files.includes("pnpm-lock.yaml");

    if (packageChanged && !lockfileChanged) {
        fail(
            "package.json was modified but pnpm-lock.yaml was not updated. Did you run `pnpm install`?"
        );
    }
};

/**
 * Reminds about draft/WIP status
 */
const checkDraftStatus = (): void => {
    if (danger.gitlab?.mr?.work_in_progress) {
        message(
            "This MR is marked as WIP/Draft. Please mark it as ready when it's complete and ready for review."
        );
    }
};

/**
 * Checks if source changes have corresponding test updates
 */
const checkTestCoverage = (): void => {
    const modifiedFiles = danger.git.modified_files;
    const createdFiles = danger.git.created_files;
    const allFiles = [...modifiedFiles, ...createdFiles];

    const hasSourceChanges = allFiles.some((file) => {
        return (
            /\.(ts|tsx|js|jsx)$/.test(file) &&
            !/\.(test|spec)\.(ts|tsx|js|jsx)$/.test(file) &&
            !/\.stories\.(ts|tsx|js|jsx)$/.test(file)
        );
    });

    const hasTestFiles = allFiles.some((file) =>
        /\.(test|spec)\.(ts|tsx|js|jsx)$/.test(file)
    );

    if (hasSourceChanges && !hasTestFiles) {
        warn(
            "This MR modifies source code but doesn't include test changes. Please consider adding or updating tests to maintain code quality."
        );
    }
};

/**
 * Positive feedback for detailed descriptions
 */
const encourageGoodPractices = (): void => {
    const description = danger.gitlab?.mr?.description || "";

    if (description.length > 50) {
        message("Thanks for the detailed description!");
    }
};

// ============================================================================
// Main Execution
// ============================================================================

checkMrDescription();
checkPrSize();
checkLockfileSync();
checkDraftStatus();
checkTestCoverage();
encourageGoodPractices();
