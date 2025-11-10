#!/bin/bash


export VERSION="1.0.0-${FEATURE_ENV}"
export APP="enigma-ui-storybook"

source ./config/.env

function sanitize_branch_name() {
    local branch_name="$1"
    echo "$branch_name" | tr '/-' '_' | tr '[:upper:]' '[:lower:]'
}

export BUILD_BRANCH=$(sanitize_branch_name "$CI_COMMIT_BRANCH")

export STORYBOOK_FEATURE_ENV=${FEATURE_ENV}
export STORYBOOK_CI_COMMIT_SHORT_SHA=${CI_COMMIT_SHORT_SHA}
export STORYBOOK_CI_COMMIT_BRANCH=${CI_COMMIT_BRANCH}

if [[ "$FEATURE_ENV" == "prod" ]]; then
    DOCSTORE_ASSET_PREFIX="v1"
else
    DOCSTORE_ASSET_PREFIX="v1/${BUILD_BRANCH}"
fi

export OLYMPUS_CLIENT_SECRET DOCSTORE_ASSET_PREFIX

echo "Building ${APP} version: ${VERSION}, branch: ${BUILD_BRANCH}, env: ${FEATURE_ENV}, prefix: ${DOCSTORE_ASSET_PREFIX}"

pnpm i --frozen-lockfile
pnpm build-storybook 
pnpm postbuild-storybook
pnpm exec sync-assets --configFile=./config/sa-config.cjs



