// assign_reviewers.js

// --- Configuration from CI/CD Environment Variables ---
const GITLAB_URL = process.env.CI_SERVER_URL || "https://gitlab.com";
const PROJECT_ID = process.env.CI_PROJECT_ID;
const MERGE_REQUEST_IID = process.env.CI_MERGE_REQUEST_IID;
const ACCESS_TOKEN = process.env.GITLAB_REVIEWER_ACCESS_TOKEN;

const REVIEWER_ID_LIST_STR = process.env.REVIEWER_ID_LIST;

// Conditional assignment logic: Initializes REVIEWER_IDS as an empty array
// if the environment variable is empty.
let REVIEWER_IDS = [];
if (REVIEWER_ID_LIST_STR) {
    REVIEWER_IDS = REVIEWER_ID_LIST_STR.split(",")
        .map((id) => parseInt(id.trim(), 10))
        .filter((id) => !isNaN(id));
}

const REQUIRED_REVIEWERS_COUNT = 2;

const API_HEADERS = {
    "Private-Token": ACCESS_TOKEN,
    "Content-Type": "application/json",
};

// --- Helper to safely fetch all pages from a paginated API ---
async function fetchPaginatedApiData(url, params = {}) {
    let results = [];
    let page = 1;
    let nextLink = null;

    do {
        const urlParams = new URLSearchParams({
            ...params,
            page: page,
            per_page: 100,
        }).toString();
        const fullUrl = nextLink || `${url}?${urlParams}`;

        const response = await fetch(fullUrl, { headers: API_HEADERS });
        if (!response.ok) {
            throw new Error(`API request failed: ${response.statusText}`);
        }

        const data = await response.json();
        results = results.concat(data);

        nextLink = null;
        const linkHeader = response.headers.get("link");
        if (linkHeader) {
            const nextMatch = linkHeader.match(/<([^>]+)>; rel="next"/);
            if (nextMatch) {
                nextLink = nextMatch[1];
            }
        }
        page++;
    } while (nextLink);

    return results;
}

// --- Fetch current MR details ---
async function getCurrentMergeRequest() {
    const mrUrl = `${GITLAB_URL}/api/v4/projects/${PROJECT_ID}/merge_requests/${MERGE_REQUEST_IID}`;
    const response = await fetch(mrUrl, { headers: API_HEADERS });
    if (!response.ok) {
        throw new Error(`Failed to fetch current MR: ${response.statusText}`);
    }
    return response.json();
}

// --- NEW HELPER FUNCTION: Isolates the inner loop logic ---
function updateLoadForReviewers(mr, reviewerLoad) {
    (mr.reviewers || []).forEach((reviewer) => {
        const reviewerId = reviewer.id;

        // If the reviewer ID is in our Map, increment its load.
        if (reviewerLoad.has(reviewerId)) {
            let currentLoad = reviewerLoad.get(reviewerId);
            reviewerLoad.set(reviewerId, currentLoad + 1);
        }
    });
}

// --- 1. Calculate Current Load ---
async function getReviewerLoad() {
    console.log("1. Calculating reviewer load...");

    // Map is used for efficient O(1) average-time lookups
    const reviewerLoad = new Map();
    REVIEWER_IDS.forEach((id) => reviewerLoad.set(id, 0));

    const mrsUrl = `${GITLAB_URL}/api/v4/projects/${PROJECT_ID}/merge_requests`;
    const mrs = await fetchPaginatedApiData(mrsUrl, { state: "opened" });

    mrs.forEach((mr) => {
        // Skip the MR that triggered this pipeline
        if (String(mr.iid) === MERGE_REQUEST_IID) {
            return;
        }

        // Call helper function to process reviewers of this MR
        updateLoadForReviewers(mr, reviewerLoad);
    });

    // Convert Map back to a simple object for logging
    return Object.fromEntries(reviewerLoad);
}

// --- 2. Determine and Assign Reviewers ---
async function assignReviewers(reviewerLoad) {
    console.log("2. Assigning the least-loaded reviewers...");

    // Sort by load (value) ascending
    const sortedReviewerLoads = Object.entries(reviewerLoad).sort(
        ([, countA], [, countB]) => countA - countB
    );

    // Select the top N least-loaded reviewer IDs
    const selectedReviewerIds = sortedReviewerLoads
        .slice(0, REQUIRED_REVIEWERS_COUNT)
        .map(([id]) => parseInt(id, 10));

    console.log(`Current Reviewer Load: ${JSON.stringify(reviewerLoad)}`);
    console.log(`Selected reviewer IDs: ${selectedReviewerIds}`);

    const updateMrUrl = `${GITLAB_URL}/api/v4/projects/${PROJECT_ID}/merge_requests/${MERGE_REQUEST_IID}`;

    const payload = {
        reviewer_ids: selectedReviewerIds,
    };

    const response = await fetch(updateMrUrl, {
        method: "PUT",
        headers: API_HEADERS,
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
            `Failed to assign reviewers. Status: ${response.status}, Details: ${errorText}`
        );
    }

    console.log("Successfully assigned reviewers to the Merge Request.");
}

// --- Main execution ---
async function main() {
    try {
        if (REVIEWER_IDS.length < REQUIRED_REVIEWERS_COUNT) {
            console.error(
                `Need at least ${REQUIRED_REVIEWERS_COUNT} IDs in REVIEWER_ID_LIST. Skipping assignment.`
            );
            process.exit(1);
        }

        const currentMr = await getCurrentMergeRequest();
        const existingReviewers = currentMr.reviewers || [];

        // Optimization: Use a Set for O(1) average-time lookup for existence check
        const reviewerIdSet = new Set(REVIEWER_IDS);

        const hasReviewer = existingReviewers.some((reviewer) =>
            reviewerIdSet.has(reviewer.id)
        );

        if (hasReviewer) {
            console.log(
                "MR already has a reviewer from the list. Skipping automatic assignment."
            );
            return;
        }

        console.log(
            "No reviewer from the list found. Proceeding with load-based assignment..."
        );

        const reviewerLoad = await getReviewerLoad();
        await assignReviewers(reviewerLoad);
    } catch (e) {
        console.error(
            `An error occurred during reviewer assignment: ${e.message}`
        );
        // Ensure the CI job fails on error
        process.exit(1);
    }
}

main();
