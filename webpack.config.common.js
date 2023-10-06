const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const TsconfigPathsPlugin = require("tsconfig-paths-webpack-plugin");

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
        plugins: [new TsconfigPathsPlugin()],
        extensions: [".js", ".jsx", ".ts", ".tsx", ".css", ".scss"],
    },
    module: {
        rules: [
            {
                test: /\.ts$|\.tsx$/,
                use: "ts-loader",
                exclude: /node_modules/,
            },
            {
                test: /\.scss$/i,
                use: ["style-loader", "css-loader", "postcss-loader"],
            },
        ],
    },
};
