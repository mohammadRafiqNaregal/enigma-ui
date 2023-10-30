const { BundleAnalyzerPlugin } = require("webpack-bundle-analyzer");
const { merge } = require("webpack-merge");
const packageJson = require("./package.json");
const commonConfig = require("./webpack.config.common.js");

const analyze = process.env.ANALYZE;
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
    plugins: [
        analyze &&
            new BundleAnalyzerPlugin({
                openAnalyzer: true,
                analyzerPort: 9000,
            }),
    ],
});
