const path = require("path");
const { merge } = require("webpack-merge");
const commonConfig = require("./webpack.config.common.js");

module.exports = merge(commonConfig, {
    mode: "production",
    entry: "./src/index.ts",
    output: {
        filename: "index.js",
        path: path.resolve(__dirname, "dist"),
    },
    externals: {
        "react": "react", // Excluding React from bundling
        "react-dom": "react-dom", // Excluding React DOM from bundling
    },
});
