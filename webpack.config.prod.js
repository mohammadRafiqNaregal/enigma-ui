const { merge } = require("webpack-merge");
const commonConfig = require("./webpack.config.common.js");

module.exports = merge(commonConfig, {
  mode: "production",
  entry: "./src/index.ts",
  output: {
    library: "pp-storybook",
    libraryTarget: "umd",
    globalObject: "this",
    umdNamedDefine: true,
  },
  externals: {
    react: "react", // Excluding React from bundling
    "react-dom": "react-dom", // Excluding React DOM from bundling
  },
});
