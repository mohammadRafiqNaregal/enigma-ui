import React, { useEffect } from "react";
import { Badge } from "@storybook/components";

const StorybookHeader = () => {
    const {
        STORYBOOK_FEATURE_ENV,
        STORYBOOK_CI_COMMIT_SHORT_SHA,
        STORYBOOK_BUILD_EPOCH_MS,
        STORYBOOK_CI_COMMIT_BRANCH,
    } = process.env;

    const isProd = STORYBOOK_FEATURE_ENV === "prod";

    useEffect(() => {
        console.log({
            featureEnv: STORYBOOK_FEATURE_ENV,
            commitShortSha: STORYBOOK_CI_COMMIT_SHORT_SHA,
            buildEpochMs: STORYBOOK_BUILD_EPOCH_MS
                ? new Date(+STORYBOOK_BUILD_EPOCH_MS)
                : null,
            commitBranch: STORYBOOK_CI_COMMIT_BRANCH,
        });
    }, []);

    return (
        <div
            className="custom-header"
            style={{ display: "flex", alignItems: "center", gap: "10px" }}
        >
            <img
                src="/enigma-logo.png"
                width={100}
                height={50}
                alt="Enigma Logo"
                style={{
                    objectFit: "contain",
                    objectPosition: "left",
                    flexShrink: 0,
                }}
            />
            <Badge status={isProd ? "positive" : "negative"}>
                {isProd ? "Production" : "Stage"}
            </Badge>
        </div>
    );
};

export default StorybookHeader;
