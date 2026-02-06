import commonjs from "@rollup/plugin-commonjs";
import resolve from "@rollup/plugin-node-resolve";
import svgr from "@svgr/rollup";
import analyzer from "rollup-plugin-analyzer";
import del from "rollup-plugin-delete";
import peerDepsExternal from "rollup-plugin-peer-deps-external";
import typescript from "rollup-plugin-typescript2";
import url from "rollup-plugin-url";
import ttsc from "ttypescript";
import copy from "rollup-plugin-copy";
import pkg from "./package.json" assert { type: "json" };
import SvgoConfig from "./svgo.config.js";

const analyze = process.env.ANALYZE;

const OUTPUT_DIR = "build";

export default [
    {
        input: "src/index.ts",
        output: [
            {
                file: pkg.main,
                format: "cjs",
                sourcemap: true,
                interop: "auto",
            },
            {
                dir: `./${OUTPUT_DIR}/ui/esm`,
                format: "esm",
                sourcemap: true,
                preserveModules: true,
            },
        ],
        plugins: [
            del({ targets: `./${OUTPUT_DIR}/ui/*` }),
            peerDepsExternal({
                includeDependencies: true,
            }),
            resolve(),
            url(),
            url({
                include: ["**/*.ttf"],
                limit: Infinity,
            }),
            svgr({
                svgoConfig: SvgoConfig,
            }),
            commonjs(),
            typescript({
                typescript: ttsc,
                useTsconfigDeclarationDir: true,
                clean: true,
                tsconfigOverride: {
                    compilerOptions: {
                        moduleResolution: "node",
                    },
                    exclude: [
                        "node_modules",
                        "dist",
                        "**/*.spec.tsx",
                        "**/*.spec.ts",
                        "**/*.stories.tsx",
                        "**/*.stories.ts",
                        "src/docs/**",
                        "src/node/**",
                    ],
                },
            }),
            analyze && analyzer(),
        ],
    },
    {
        input: "src/node/index.ts",
        output: [
            {
                dir: `./${OUTPUT_DIR}/node`,
                format: "cjs",
                sourcemap: true,
                preserveModules: true,
                preserveModulesRoot: "src/node",
            },
        ],
        plugins: [
            del({ targets: `./${OUTPUT_DIR}/node/*` }),
            peerDepsExternal({
                includeDependencies: true,
            }),
            resolve({ exportConditions: ["node"] }),
            commonjs(),
            typescript({
                typescript: ttsc,
                useTsconfigDeclarationDir: true,
                clean: true,
                tsconfig: "./src/node/tsconfig.json",
            }),
            copy({
                targets: [{ src: ["src/node/assets"], dest: "build/node" }],
            }),
        ],
    },
];
