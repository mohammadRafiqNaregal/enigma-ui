module.exports = {
    test: /\.svg$/i,
    issuer: /\.tsx?$/,
    use: [
        {
            loader: "@svgr/webpack",
            options: {
                svgoConfig: {
                    plugins: [
                        {
                            name: "preset-default",
                            params: {
                                overrides: {
                                    removeViewBox: false,
                                },
                            },
                        },
                    ],
                },
            },
        },
        "url-loader",
    ],
};
