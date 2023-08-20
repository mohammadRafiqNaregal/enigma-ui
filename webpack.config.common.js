const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  output: {
    path: path.join(__dirname, "/dist"), // the bundle output path
    filename: "index.js", // the name of the bundle
    publicPath: "/",
  },

  plugins: [
    new HtmlWebpackPlugin(
      Object.assign(
        {},
        {
          inject: true,
          template: "examples/public/index.html",
          favicon: "examples/public/favicon.ico",
        }
      )
    ),
  ],
  resolve: {
    extensions: [".js", ".jsx", ".ts", ".tsx"],
  },

  module: {
    rules: [
      {
        test: /\.ts$|\.tsx$/,
        use: "ts-loader",
        exclude: /node_modules/,
      },
    ],
  },
  externals: {
    react: "react", // Excluding React from bundling
    "react-dom": "react-dom", // Excluding React DOM from bundling
  },
};
