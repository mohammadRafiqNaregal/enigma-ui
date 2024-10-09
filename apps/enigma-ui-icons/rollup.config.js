import typescriptPlugin from "@rollup/plugin-typescript";
import dtsPlugin from "rollup-plugin-dts";

const commonInput = {
    input: "./src/icons/index.ts",
    plugins: [
        typescriptPlugin({ declaration: false }),
        {
            closeBundle() {
                if (!process.env.ROLLUP_WATCH) {
                    setTimeout(() => process.exit(0), 5000);
                }
            },
            name: "force-close",
        },
    ],
};

const config = [
    {
        ...commonInput,
        output: [
            {
                dir: "dist/esm",
                format: "esm",
                preserveModules: true,
            },
            {
                dir: "dist/cjs",
                format: "cjs",
            },
        ],
        external: ["react/jsx-runtime"],
    },
    {
        ...commonInput,
        plugins: [dtsPlugin()],
        output: {
            file: `dist/types.d.ts`,
            format: "es",
        },
    },
];

export default config;
