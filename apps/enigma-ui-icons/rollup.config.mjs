import typescript from "rollup-plugin-typescript2";
import ttsc from "ttypescript";

const config = [
    {
        input: "./src/icons/index.ts",
        plugins: [
            typescript({
                typescript: ttsc,
                useTsconfigDeclarationDir: true,
            }),
        ],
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
];

export default config;
