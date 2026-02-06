#!/bin/bash

# Check the environment and apply appropriate versioning
if [ "$PUBLISH_ENV" = "stage" ]; then
    echo "Creating snapshot version for stage environment with git commit hash..."
    PREID="SNAPSHOT-$(git rev-parse --short HEAD)"
    pnpm -F $PACKAGE_NAME exec pnpm version prerelease --preid=$PREID -ws false --no-git-tag-version
elif [ "$PUBLISH_ENV" = "production" ]; then
    echo "Creating production version: $VERSION_TYPE"
    pnpm -F $PACKAGE_NAME exec pnpm version $VERSION_TYPE -ws false --no-git-tag-version
else
    echo "Error: PUBLISH_ENV variable must be set to either 'stage' or 'production'"
    exit 1
fi

