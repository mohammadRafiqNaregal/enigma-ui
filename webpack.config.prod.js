const { BundleAnalyzerPlugin } = require("webpack-bundle-analyzer");
const { merge } = require("webpack-merge");
const commonConfig = require("./webpack.config.common.js");

const analyze = process.env.ANALYZE;

module.exports = (env) => {
    return merge(commonConfig(env), {
        mode: "production",
        externals: {
            "react": "react", // Excluding React from bundling
            "react-dom": "react-dom", // Excluding React DOM from bundling
        },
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
};
