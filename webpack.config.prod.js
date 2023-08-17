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
});
