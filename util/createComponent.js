const fs = require("fs");
const path = require("path");

const componentName = process.argv[2];

if (!componentName) {
    console.error("Please provide a valid component name.");
    process.exit(1);
}

console.log(`Creating Component Templates with name: ${componentName}`);

const templatesPath = path.join(__dirname, "templates");
const templateFiles = fs.readdirSync(templatesPath);

const generatedTemplates = templateFiles.map((templateFileName) => {
    const templatePath = path.join(templatesPath, templateFileName);
    const templateFunction = require(templatePath);
    return templateFunction(componentName);
});

const componentDirectory = `./src/components/${
    componentName.charAt(0).toLowerCase() + componentName.slice(1)
}`;

if (fs.existsSync(componentDirectory)) {
    console.error(`Component ${componentName} already exists.`);
    process.exit(1);
}

fs.mkdirSync(componentDirectory);
generatedTemplates.forEach((generatedTemplate) => {
    const filePath = path.join(
        componentDirectory,
        `${componentName.charAt(0).toLowerCase() + componentName.slice(1)}${
            generatedTemplate.extension
        }`
    );
    fs.writeFileSync(filePath, generatedTemplate.content);
});

const filePath = path.join(componentDirectory, `index.ts`);
fs.writeFileSync(
    filePath,
    `export * from "./${
        componentName.charAt(0).toLowerCase() + componentName.slice(1)
    }";`
);

const testFolder = path.join(componentDirectory, "__tests__");
if (!fs.existsSync(testFolder)) {
    fs.mkdirSync(testFolder);

    const oldPath = path.join(componentDirectory, `${componentName}.tests.tsx`);
    const newPath = path.join(
        componentDirectory,
        "__tests__",
        `${componentName}.tests.tsx`
    );

    fs.rename(oldPath, newPath, function (err) {
        if (err) {
            console.error(err);
            process.exit(1);
        }
    });
}

console.log(`Successfully created component under: ${componentDirectory}`);
