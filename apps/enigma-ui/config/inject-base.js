const { readFileSync, writeFileSync, existsSync } = require("fs");
const path = require("path");
const { parse } = require("node-html-parser");

const index = "./storybook-static/index.html";
const iframe = "./storybook-static/iframe.html";
const { FEATURE_ENV, BUILD_BRANCH = "" } = process.env;

/**
 * Injects or updates a <base> tag inside the Storybook index.html <head> when running
 * in staging. Ensures relative asset URLs resolve under the sanitized BUILD_BRANCH path.
 *
 * Process:
 * 1. Reads the generated Storybook index.html.
 * 2. Parses minimal DOM using node-html-parser.
 * 3. Locates <head>.
 * 4. If a <base> exists and differs, updates its href.
 * 5. If absent, inserts a new <base> as the first child of <head>.
 * 6. Writes the modified HTML back to disk.
 *
 * Failure handling:
 * Throws on error (after logging) so CI/build fails with stack trace.
 *
 * Environment variables:
 * - FEATURE_ENV: must be "staging" to perform mutation.
 * - BUILD_BRANCH: branch identifier used as path segment in the base href.
 */

function injectBase(file) {
    if (FEATURE_ENV === "staging") {
        try {
            if (!existsSync(file)) {
                return;
            }
            const html = readFileSync(file, "utf8");
            const root = parse(html);
            const head = root.querySelector("head");
            if (head) {
                const requiredHref = `/${BUILD_BRANCH}/`;
                let base = head.querySelector("base");

                if (base) {
                    base.setAttribute("href", requiredHref);
                    base.remove();
                }

                const finalBaseHtml = base
                    ? base.outerHTML
                    : `<base href="${requiredHref}" />`;

                head.insertAdjacentHTML(
                    "afterbegin",
                    `\n  ${finalBaseHtml}  \n`
                );

                const scripts = Array.from(root.querySelectorAll("script"));
                scripts.forEach((script) => {
                    const src = script.getAttribute("src");
                    if (src && !src.startsWith(requiredHref)) {
                        script.setAttribute(
                            "src",
                            path.join(requiredHref, src)
                        );
                    }
                });

                writeFileSync(file, root.toString());
            }
        } catch (e) {
            console.error("inject-base failed:", e);
            process.exit(1);
        }
    }
}

injectBase(index);
injectBase(iframe);
