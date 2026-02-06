#!/usr/bin/env node

/**
 * Package Changes Checker
 * Validates that monorepo packages don't have unpublished changes.
 *
 * Usage: node scripts/check-package-changes.js <packages>
 * Example: node scripts/check-package-changes.js enigma-ui,enigma-ui-icons
 */

const { execSync } = require("child_process");
const path = require("path");
const fs = require("fs");

// Configuration
const CONFIG = {
    SEARCH_PATHS: ["apps", "packages"],
    TAG_PATTERNS: ["${pkg}/*"],
    EXIT_CODES: { SUCCESS: 0, HAS_CHANGES: 1, ERROR: 2 },
};

// Colors for terminal output
const colors = {
    reset: "\x1b[0m",
    bright: "\x1b[1m",
    red: "\x1b[31m",
    green: "\x1b[32m",
    cyan: "\x1b[36m",
    gray: "\x1b[90m",
};

// Utility functions
const log = (msg, color = colors.reset) =>
    console.log(`${color}${msg}${colors.reset}`);

const exec = (cmd, silent = true) => {
    try {
        return execSync(cmd, {
            encoding: "utf-8",
            stdio: silent ? "pipe" : "inherit",
        }).trim();
    } catch (error) {
        return null;
    }
};

const findPackagePath = (name) => {
    for (const base of CONFIG.SEARCH_PATHS) {
        const pkgPath = `${base}/${name}`;
        if (fs.existsSync(path.join(process.cwd(), pkgPath, "package.json"))) {
            return pkgPath;
        }
    }
    if (fs.existsSync(path.join(process.cwd(), name, "package.json"))) {
        return name;
    }
    throw new Error(`Could not find package "${name}"`);
};

const getPackageInfo = (pkgPath) => {
    const file = path.join(process.cwd(), pkgPath, "package.json");
    const json = JSON.parse(fs.readFileSync(file, "utf-8"));
    const workspacePackages = Object.entries(json.dependencies || {})
        .filter(([, value]) => value.startsWith("workspace:"))
        .map(([key]) => ({
            pkgName: key.replace("@phonepe/", ""),
            ...getPackageInfo(findPackagePath(key.replace("@phonepe/", ""))),
        }));

    return {
        name: json.name,
        version: json.version,
        path: pkgPath,
        workspacePackages,
    };
};

const getLatestTag = (pkgName, verbose) => {
    for (const pattern of CONFIG.TAG_PATTERNS) {
        const tagPattern = pattern.replace("${pkg}", pkgName);
        const tags = exec(`git tag -l "${tagPattern}" --sort=-version:refname`);
        if (tags) {
            const tagList = tags.split("\n").filter(Boolean);
            if (tagList.length > 0) {
                if (verbose)
                    log(
                        `Found ${tagList.length} tags for pattern "${tagPattern}"`,
                        colors.gray
                    );
                return tagList[0];
            }
        }
    }
    return null;
};

const analyzePackage = (pkgName, pkgInfo, verbose) => {
    const { name, path: pkgPath, version } = pkgInfo;
    const tag = getLatestTag(pkgName, verbose);

    const changedFiles = tag
        ? exec(`git diff --name-only ${tag}..HEAD -- ${pkgPath}`)
        : exec(`git log --name-only --pretty=format: -- ${pkgPath}`);

    const commits = tag
        ? exec(`git log ${tag}..HEAD --oneline -- ${pkgPath}`)
        : exec(`git log --oneline --all -- ${pkgPath}`);

    const files = changedFiles ? changedFiles.split("\n").filter(Boolean) : [];
    const commitList = commits ? commits.split("\n").filter(Boolean) : [];

    return {
        packageName: pkgName,
        fullName: name,
        version,
        path: pkgPath,
        latestTag: tag || "none",
        hasChanges: files.length > 0,
        changedFilesCount: files.length,
        changedFiles: files,
        commitCount: commitList.length,
        commits: commitList,
    };
};

const displayResult = (result, verbose) => {
    log(
        `\n${colors.bright}=== Checking package: ${result.packageName} ===${colors.reset}\n`
    );
    log(`${colors.cyan}Package:${colors.reset} ${result.fullName}`);
    log(`${colors.cyan}Version:${colors.reset} ${result.version}`);
    log(`${colors.cyan}Path:${colors.reset} ${result.path}`);
    log(`${colors.cyan}Latest Tag:${colors.reset} ${result.latestTag}\n`);
    log(`Commits since tag: ${result.commitCount}`);
    log(`Files changed: ${result.changedFilesCount}\n`);

    if (result.hasChanges) {
        log(`${colors.red}✗ Package has UNPUBLISHED changes${colors.reset}`);
        log(`${colors.bright}Status: HAS CHANGES${colors.reset}\n`);

        if (verbose && result.commits.length > 0) {
            log("Recent commits:", colors.gray);
            result.commits
                .slice(0, 10)
                .forEach((c) => log(`  ${c}`, colors.gray));
            if (result.commits.length > 10) {
                log(
                    `  ... and ${result.commits.length - 10} more`,
                    colors.gray
                );
            }
            log("");
        }

        if (verbose && result.changedFiles.length > 0) {
            const showCount = Math.min(20, result.changedFiles.length);
            log(
                `Changed files (showing ${showCount} of ${result.changedFiles.length}):`,
                colors.gray
            );
            result.changedFiles
                .slice(0, showCount)
                .forEach((f) => log(`  ${f}`, colors.gray));
            if (result.changedFiles.length > showCount) {
                log(
                    `  ... and ${result.changedFiles.length - showCount} more`,
                    colors.gray
                );
            }
            log("");
        }
    } else {
        log(`${colors.green}✓ Package is UP TO DATE${colors.reset}`);
        log(`${colors.bright}Status: NO CHANGES${colors.reset}\n`);
    }
};

const showHelp = () => {
    log(`
${colors.bright}Package Changes Checker${colors.reset}

${colors.bright}Usage:${colors.reset}
  node scripts/check-package-changes.js <packages> [options]

${colors.bright}Arguments:${colors.reset}
  packages        Comma-separated list of package names (e.g., enigma-ui,enigma-ui-icons)

${colors.bright}Options:${colors.reset}
  --verbose, -v   Show detailed output
  --json          Output as JSON
  --help, -h      Show this help

${colors.bright}Examples:${colors.reset}
  node scripts/check-package-changes.js enigma-ui
  node scripts/check-package-changes.js enigma-ui,enigma-ui-icons
  node scripts/check-package-changes.js enigma-ui,enigma-ui-icons --verbose
  node scripts/check-package-changes.js enigma-ui,enigma-ui-icons --json

${colors.bright}Exit Codes:${colors.reset}
  0 - All packages up to date
  1 - One or more packages have unpublished changes
  2 - Error occurred
    `);
};

// Main execution
const main = () => {
    if (process.env.PUBLISH_ENV === "stage") {
        process.exit(CONFIG.EXIT_CODES.SUCCESS);
    }

    const args = process.argv.slice(2);

    if (args.length === 0 || args.includes("--help") || args.includes("-h")) {
        showHelp();
        process.exit(CONFIG.EXIT_CODES.SUCCESS);
    }

    const verbose = args.includes("--verbose") || args.includes("-v");
    const jsonOutput = args.includes("--json");
    const packageInput = args.find(
        (arg) => !arg.startsWith("--") && !arg.startsWith("-")
    );

    if (!packageInput) {
        console.error(
            `${colors.red}Error: No packages specified${colors.reset}`
        );
        process.exit(CONFIG.EXIT_CODES.ERROR);
    }

    const packages = packageInput
        .split(",")
        .map((p) => p.trim())
        .filter(Boolean);

    if (packages.length === 0) {
        console.error(
            `${colors.red}Error: No valid package names provided${colors.reset}`
        );
        process.exit(CONFIG.EXIT_CODES.ERROR);
    }

    try {
        const results = packages
            .map((pkg) => {
                const pkgPath = findPackagePath(pkg);
                const info = getPackageInfo(pkgPath);

                if (info.workspacePackages.length > 0) {
                    log(
                        `${colors.cyan}Found dependent packages:${colors.reset} ${info.workspacePackages.map((p) => p.name).join(", ")}`
                    );

                    return info.workspacePackages.map((dependentPkg) =>
                        analyzePackage(
                            dependentPkg.pkgName,
                            dependentPkg,
                            verbose
                        )
                    );
                }
                return [];
            })
            .flat();

        const failures = results.filter((r) => r.hasChanges);

        if (!jsonOutput) {
            results.forEach((result) => displayResult(result, verbose));
        }

        if (jsonOutput) {
            console.log(JSON.stringify({ results, failures }, null, 2));
        }

        if (failures.length > 0) {
            if (!jsonOutput) {
                log(
                    `${colors.red}${colors.bright}${"=".repeat(56)}${colors.reset}`
                );
                log(
                    `${colors.red}${colors.bright}VALIDATION FAILED${colors.reset}\n`
                );

                failures.forEach((failure) => {
                    log(
                        `${colors.red}✗ ${failure.fullName} has changes that are not released yet. Please publish package first to fix this failure.${colors.reset}`
                    );
                    log(
                        `${colors.gray}  - Latest Tag: ${failure.latestTag}${colors.reset}`
                    );
                    log(
                        `${colors.gray}  - Commits: ${failure.commitCount}${colors.reset}`
                    );
                    log(
                        `${colors.gray}  - Files Changed: ${failure.changedFilesCount}${colors.reset}\n`
                    );
                });

                log(
                    `${colors.red}${colors.bright}${"=".repeat(56)}${colors.reset}\n`
                );
            }

            process.exit(CONFIG.EXIT_CODES.HAS_CHANGES);
        }

        if (!jsonOutput) {
            log(
                `${colors.green}${colors.bright}✓ All packages are up to date${colors.reset}\n`
            );
        }

        process.exit(CONFIG.EXIT_CODES.SUCCESS);
    } catch (error) {
        console.error(
            `${colors.red}${colors.bright}Error: ${error.message}${colors.reset}\n`
        );
        if (verbose) console.error(error.stack);
        process.exit(CONFIG.EXIT_CODES.ERROR);
    }
};

// Run if called directly
if (require.main === module) {
    main();
}
