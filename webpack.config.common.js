const path = require("path");
const TsconfigPathsPlugin = require("tsconfig-paths-webpack-plugin");

module.exports = (env) => {
    const { outputModule = "cjs" } = env;
    const isESM = outputModule === "esm";

    const output = {
        filename: isESM ? "index.mjs" : "index.js",
        path: path.join(__dirname, `/build/${outputModule}`), // the bundle output path
        library: { type: isESM ? "module" : "commonjs2" },
    };

    if (env.outputModule === "esm") {
        Object.assign(output, {
            environment: { module: true },
        });
    }

    return {
        output,
        entry: "./src/index.ts",
        plugins: [],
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
};
