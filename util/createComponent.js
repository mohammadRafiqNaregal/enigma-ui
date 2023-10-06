const fs = require("fs");
const path = require("path");
const { ESLint } = require("eslint");
const { camelCase, upperFirst } = require("lodash");
const { format, resolveConfig } = require("prettier");

function getPrettierParser(extension) {
    if (/\.tsx?$/.test(extension)) {
        return "typescript";
    } else if (/\.jsx?$/.test(extension)) {
        return "babel";
    }
    return null;
}

async function getFormattedContent(content, extension) {
    const parser = getPrettierParser(extension);
    const prettierConfig = await resolveConfig("./.prettierrc");
    return parser
        ? await format(content, {
              ...prettierConfig,
              parser,
          })
        : content;
}

async function lintGeneratedFiles(filesPath) {
    const eslint = new ESLint({
        useEslintrc: true,
        fix: true,
    });

    // Lint files. This doesn't modify target files.
    const results = await eslint.lintFiles([filesPath]);

    // Modify the files with the fixed code.
    await ESLint.outputFixes(results);
}

const componentName = process.argv[2];

if (!componentName) {
    console.error("Please provide a valid component name.");
    process.exit(1);
}

// Converts `foo_bar` | `fooBar` | `foo-bar` -> `FooBar`
const normalizedComponentName = upperFirst(camelCase(componentName));

console.log(
    `Creating Component Templates with name: ${normalizedComponentName}`
);

async function generateFilesFromTemplates() {
    const templatesPath = path.join(__dirname, "templates");
    const templateFiles = fs.readdirSync(templatesPath);

    const generatedTemplates = templateFiles.map((templateFileName) => {
        const templatePath = path.join(templatesPath, templateFileName);
        const templateFunction = require(templatePath);
        return templateFunction(normalizedComponentName);
    });

    const componentDirectory = `./src/components/${
        normalizedComponentName.charAt(0).toLowerCase() +
        normalizedComponentName.slice(1)
    }`;

    if (fs.existsSync(componentDirectory)) {
        console.error(`Component ${normalizedComponentName} already exists.`);
        process.exit(1);
    }

    fs.mkdirSync(componentDirectory);
    for (const generatedTemplate of generatedTemplates) {
        const filePath = path.join(
            componentDirectory,
            `${normalizedComponentName}${generatedTemplate.extension}`
        );
        const formattedContent = await getFormattedContent(
            generatedTemplate.content,
            generatedTemplate.extension
        );
        fs.writeFileSync(filePath, formattedContent);
    }

    const filePath = path.join(componentDirectory, `index.ts`);
    fs.writeFileSync(
        filePath,
        await getFormattedContent(
            `export * from "./${normalizedComponentName}";`,
            ".ts"
        )
    );

    const testFolder = path.join(componentDirectory, "__tests__");
    if (!fs.existsSync(testFolder)) {
        fs.mkdirSync(testFolder);

        const oldPath = path.join(
            componentDirectory,
            `${normalizedComponentName}.tests.tsx`
        );
        const newPath = path.join(
            componentDirectory,
            "__tests__",
            `${normalizedComponentName}.tests.tsx`
        );

        fs.rename(oldPath, newPath, function (err) {
            if (err) {
                console.error(err);
                process.exit(1);
            }
        });
    }
    return componentDirectory;
}

generateFilesFromTemplates().then((componentDirectory) => {
    console.log(`Successfully created component under: ${componentDirectory}`);
    lintGeneratedFiles(`${componentDirectory}/**/*`).then(() =>
        console.log(`Successfully linted the generated files`)
    );
});
