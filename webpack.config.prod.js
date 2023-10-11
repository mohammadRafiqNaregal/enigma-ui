const { merge } = require("webpack-merge");
const packageJson = require("./package.json");
const commonConfig = require("./webpack.config.common.js");

module.exports = merge(commonConfig, {
    mode: "production",
    entry: "./src/index.ts",
    output: {
        filename: "index.mjs",
        library: { type: "module" },
        environment: { module: true },
    },
    externals: [...Object.keys(packageJson.peerDependencies || {})],
    devtool: "source-map",
    experiments: {
        outputModule: true,
    },
});
