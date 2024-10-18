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
                dir: `./${OUTPUT_DIR}/esm`,
                format: "esm",
                sourcemap: true,
                preserveModules: true,
            },
        ],
        plugins: [
            del({ targets: `./${OUTPUT_DIR}/*` }),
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
            }),
            copy({
                targets: [{ src: ["node/assets"], dest: "build" }],
            }),
            analyze && analyzer(),
        ],
    },
];
